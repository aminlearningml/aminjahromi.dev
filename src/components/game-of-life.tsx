"use client";

import { useEffect, useRef, useState } from "react";

const COLS = 48;
const ROWS = 10;
const CELL = 4;

const randomGrid = () => Array.from({ length: COLS * ROWS }, () => Math.random() < 0.3);

/** One generation; edges wrap around. */
function step(grid: boolean[]) {
  return grid.map((alive, i) => {
    const x = i % COLS;
    const y = Math.floor(i / COLS);
    let neighbours = 0;
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        if (grid[((y + dy + ROWS) % ROWS) * COLS + ((x + dx + COLS) % COLS)]) neighbours++;
      }
    }
    return neighbours === 3 || (alive && neighbours === 2);
  });
}

export function GameOfLife() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const grid = useRef<boolean[]>([]);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const element = canvas.current;
    const context = element?.getContext("2d");
    if (!element || !context) return;

    function draw() {
      context!.clearRect(0, 0, COLS * CELL, ROWS * CELL);
      context!.fillStyle = getComputedStyle(element!).color;
      grid.current.forEach((alive, i) => {
        if (alive) {
          context!.fillRect((i % COLS) * CELL, Math.floor(i / COLS) * CELL, CELL - 1, CELL - 1);
        }
      });
    }

    if (grid.current.length === 0) grid.current = step(randomGrid());
    draw();
    if (!running) return;

    let generation = 0;
    const id = setInterval(() => {
      // Reseed now and then, because most boards settle into still lifes.
      grid.current = ++generation % 200 === 0 ? randomGrid() : step(grid.current);
      draw();
    }, 250);
    return () => clearInterval(id);
  }, [running]);

  return (
    <button
      type="button"
      aria-pressed={running}
      onClick={() => setRunning(!running)}
      className="flex cursor-pointer items-center gap-4 py-2 text-left text-muted hover:text-fg"
    >
      <canvas ref={canvas} width={COLS * CELL} height={ROWS * CELL} aria-hidden />
      <span>{running ? "pause life" : "run life"}</span>
    </button>
  );
}
