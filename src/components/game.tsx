"use client";

import { useEffect, useRef, useState } from "react";
import { createDinoGame, type DinoGame } from "@/lib/dino-game";

const RETRY_DELAY_MS = 400; // So the tap that came too late doesn't restart the game.

export function Game() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameRef = useRef<DinoGame | null>(null);
  const overAtRef = useRef(0);
  const [mode, setMode] = useState<"idle" | "playing" | "over">("idle");
  const [score, setScore] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const game = createDinoGame(canvas, {
      onScore: setScore,
      onOver() {
        overAtRef.current = performance.now();
        setMode("over");
      },
    });
    gameRef.current = game;

    // Scrolling away ends the game.
    let seen = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting && seen) {
        setMode("idle");
        game.reset();
      }
      seen = entry.isIntersecting;
    });
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      game.destroy();
    };
  }, []);

  function press() {
    if (mode === "playing") {
      gameRef.current?.jump();
    } else if (performance.now() - overAtRef.current > RETRY_DELAY_MS) {
      setScore(0);
      setMode("playing");
      gameRef.current?.start();
    }
  }

  const message = {
    idle: "Tap to play",
    playing: `Score ${score}`,
    over: `Game over. Score ${score}. Tap to try again`,
  }[mode];

  return (
    <button
      type="button"
      className="block w-full cursor-pointer touch-manipulation pt-3 md:pt-6 text-left select-none focus-visible:-outline-offset-4"
      // Jumps react to the press itself. Starting waits for a full click, so that
      // scrolling past with a finger on the game doesn't start it.
      onPointerDown={() => mode === "playing" && press()}
      onClick={(event) => {
        event.currentTarget.focus({ preventScroll: true });
        if (mode !== "playing" || event.detail === 0) press();
      }}
      onKeyDown={(event) => {
        if (event.key !== " " && event.key !== "Enter") return;
        event.preventDefault();
        if (!event.repeat) press();
      }}
      onKeyUp={(event) => event.key === " " && event.preventDefault()}
    >
      <span
        data-column
        className="mx-auto block max-w-6xl px-5 text-base font-bold tabular-nums md:px-10 md:text-right"
      >
        {message}
      </span>
      <canvas
        ref={canvasRef}
        aria-hidden
        className="block h-[7.5rem] md:h-[clamp(8.75rem,24svh,13.25rem)] w-full"
      />
    </button>
  );
}
