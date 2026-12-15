// A one-button jump game in the style of the offline game in Chrome, with its own sprites.
// All distances are in sprite pixels; `unit` is the size of one sprite pixel on screen.

type Sprite = string[];

const BODY: Sprite = [
  "...........########.",
  "..........##########",
  "..........##.#######",
  "..........##########",
  "..........##########",
  "..........######....",
  "..........########..",
  "#........#####......",
  "#.......######......",
  "##.....#########....",
  "###...########.#....",
  "##############......",
  "##############......",
  ".############.......",
  "..###########.......",
  "...#########........",
  "....#######.........",
];
const STAND = [...BODY, "....###.##..........", "....##...#..........", "....#....#..........", "....##...##........."];
const RUN = [
  [...BODY, "....###.##..........", "....##...##.........", "....#...............", "....##.............."],
  [...BODY, "....###.##..........", ".....##..#..........", ".........#..........", ".........##........."],
];

const SMALL_CACTUS: Sprite = [
  "...##...",
  "...##...",
  "...##..#",
  "#..##..#",
  "#..##..#",
  "#..##..#",
  "#..#####",
  "#####...",
  "...##...",
  "...##...",
  "...##...",
  "...##...",
  "...##...",
  "...##...",
];
const TALL_CACTUS: Sprite = [
  "....###....",
  "....###....",
  "....###....",
  "....###..##",
  "....###..##",
  "##..###..##",
  "##..###..##",
  "##..###..##",
  "##..###..##",
  "##..#######",
  "##..######.",
  "#######....",
  ".######....",
  "....###....",
  "....###....",
  "....###....",
  "....###....",
  "....###....",
  "....###....",
  "....###....",
];
const beside = (...sprites: Sprite[]): Sprite =>
  sprites[0].map((_, y) => sprites.map((sprite) => sprite[y]).join("."));
const CACTI = [
  SMALL_CACTUS,
  beside(SMALL_CACTUS, SMALL_CACTUS),
  beside(SMALL_CACTUS, SMALL_CACTUS, SMALL_CACTUS),
  TALL_CACTUS,
  beside(TALL_CACTUS, TALL_CACTUS),
];

const GROUND = 8; // Space under the ground line.
const JUMP_HEIGHT = 38;
const FIELD_HEIGHT = STAND.length + JUMP_HEIGHT + GROUND + 2;
const AIR_TIME = 0.68;
const GRAVITY = (8 * JUMP_HEIGHT) / AIR_TIME ** 2;
const JUMP_SPEED = (GRAVITY * AIR_TIME) / 2;
const START_SPEED = 130;
const MIN_WARNING = 1.8; // Seconds a new cactus is in view before it arrives, at the start.
const MIN_VIEW = 210; // How much of the track must fit on the narrowest screens.

type Cactus = { x: number; sprite: Sprite; passed: boolean };

export type DinoGame = {
  start: () => void;
  jump: () => void;
  /** Stop and go back to the opening scene. */
  reset: () => void;
  destroy: () => void;
};

export function createDinoGame(
  canvas: HTMLCanvasElement,
  options: { onScore: (score: number) => void; onOver: () => void },
): DinoGame {
  const context = canvas.getContext("2d")!;
  let mode: "idle" | "playing" | "over" = "idle";
  let unit = 2;
  let width = 0; // In sprite pixels, like everything below.
  let dinoX = 0;
  let frame = 0;
  let last = 0;

  let lift = 0;
  let velocity = 0;
  let cacti: Cactus[] = [];
  let travelled = 0;
  let startSpeed = START_SPEED;
  let speed = START_SPEED;
  let untilNext = 0;
  let score = 0;

  function setScene() {
    lift = 0;
    velocity = 0;
    travelled = 0;
    speed = startSpeed;
    untilNext = 1;
    score = 0;
    const first = Math.min(width * 0.94, dinoX + 230);
    cacti = [{ x: first, sprite: SMALL_CACTUS, passed: false }];
  }

  function paint(sprite: Sprite, x: number, y0: number) {
    // Snap to whole screen pixels, otherwise faint lines show between the rows.
    const scale = unit * (window.devicePixelRatio || 1);
    const left = Math.round(x * scale) / scale;
    const bottom = Math.round(y0 * scale) / scale;
    sprite.forEach((line, y) => {
      // Draw runs of pixels as one rectangle, so no gaps show between them.
      for (const run of line.matchAll(/#+/g)) {
        context.fillRect(left + run.index, bottom - sprite.length + y, run[0].length, 1);
      }
    });
  }

  function draw() {
    const scale = unit * (window.devicePixelRatio || 1);
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    context.fillStyle = getComputedStyle(canvas).color;
    const ground = canvas.height / scale - GROUND;

    context.fillRect(0, ground - 1, width, 0.7);
    // Pebbles: a fixed, uneven pattern that repeats every 97 pixels.
    for (const [x, y, length] of [[5, 3, 3], [23, 5, 1], [38, 2, 2], [59, 4, 4], [74, 3, 1], [88, 5, 2]]) {
      for (let at = x - (travelled % 97); at < width; at += 97) {
        context.fillRect(at, ground + y - 1, length, 0.7);
      }
    }

    for (const cactus of cacti) paint(cactus.sprite, cactus.x, ground);
    const running = mode === "playing" && lift === 0;
    paint(running ? RUN[Math.floor(travelled / 12) % 2] : STAND, dinoX, ground - lift);
  }

  /** True when a filled pixel of the dinosaur overlaps a filled pixel of the cactus. */
  function hits({ x, sprite }: Cactus) {
    const dx = Math.round(x - dinoX);
    if (dx >= STAND[0].length || dx + sprite[0].length <= 0) return false;
    const dy = STAND.length - sprite.length + Math.round(lift);
    return sprite.some((line, y) =>
      [...line].some((pixel, i) => pixel === "#" && STAND[y + dy]?.[i + dx] === "#"),
    );
  }

  function advance(dt: number) {
    velocity -= GRAVITY * dt;
    lift = Math.max(0, lift + velocity * dt);
    if (lift === 0) velocity = 0;

    // Narrow screens show less of what is coming, so they top out at a lower speed.
    const ahead = width - dinoX;
    speed = Math.min(speed + 2 * dt, startSpeed + Math.min(80, ahead * 0.12));
    travelled += speed * dt;

    untilNext -= dt;
    if (untilNext <= 0) {
      // Only single small cacti at first.
      const kinds = score < 3 ? 1 : score < 8 ? 4 : CACTI.length;
      cacti.push({ x: width, sprite: CACTI[Math.floor(Math.random() * kinds)], passed: false });
      untilNext = 1.1 + Math.random() * 1.1;
    }

    for (const cactus of cacti) {
      cactus.x -= speed * dt;
      if (hits(cactus)) {
        mode = "over";
        options.onOver();
        return;
      }
      if (!cactus.passed && cactus.x + cactus.sprite[0].length < dinoX) {
        cactus.passed = true;
        options.onScore(++score);
      }
    }
    cacti = cacti.filter(({ x, sprite }) => x + sprite[0].length > 0);
  }

  function tick(now: number) {
    // A frame's timestamp can be earlier than the tap that started the game.
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
    last = now;
    advance(dt);
    draw();
    frame = mode === "playing" ? requestAnimationFrame(tick) : 0;
  }

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    mode = "idle";
    setScene();
    draw();
  }

  const observer = new ResizeObserver(() => {
    const { clientWidth, clientHeight } = canvas;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(clientWidth * ratio);
    canvas.height = Math.round(clientHeight * ratio);
    // A whole number of screen pixels per sprite pixel keeps the edges sharp.
    const fit = Math.min(3, clientHeight / FIELD_HEIGHT, clientWidth / MIN_VIEW);
    // Never zero: that would make the track endlessly wide and freeze the page.
    unit = Math.max(1, Math.floor(fit * ratio)) / ratio;
    const oldWidth = width;
    width = clientWidth / unit;
    // Line the dinosaur up with the page's text column.
    const styles = getComputedStyle(canvas.parentElement!.querySelector("[data-column]")!);
    const column = Math.max(0, (clientWidth - parseFloat(styles.maxWidth)) / 2);
    dinoX = (column + parseFloat(styles.paddingLeft)) / unit;
    startSpeed = Math.min(START_SPEED, (width - dinoX - STAND[0].length) / MIN_WARNING);
    if (mode !== "playing" && oldWidth !== width) setScene();
    draw();
  });
  observer.observe(canvas);

  return {
    start() {
      setScene();
      mode = "playing";
      last = performance.now();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(tick);
    },
    jump() {
      if (mode === "playing" && lift === 0) velocity = JUMP_SPEED;
    },
    reset,
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
    },
  };
}
