import { getBestScore, saveBestScoreHigher } from "@/lib/scores";
import { Play, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

const GRID = 20;
const CELL = 20;
const SIZE = GRID * CELL;
const INITIAL_SPEED = 150;

type Point = { x: number; y: number };
type Dir = "UP" | "DOWN" | "LEFT" | "RIGHT";

function randomFood(snake: Point[]): Point {
  let pos: Point;
  do {
    pos = {
      x: Math.floor(Math.random() * GRID),
      y: Math.floor(Math.random() * GRID),
    };
  } while (snake.some((s) => s.x === pos.x && s.y === pos.y));
  return pos;
}

export function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stateRef = useRef({
    snake: [{ x: 10, y: 10 }],
    dir: "RIGHT" as Dir,
    nextDir: "RIGHT" as Dir,
    food: { x: 5, y: 5 },
    score: 0,
    running: false,
    dead: false,
  });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState<"idle" | "running" | "dead">("idle");
  const best = getBestScore("snake");
  const [bestScore, setBestScore] = useState(best);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const s = stateRef.current;

    ctx.fillStyle = "#0d1117";
    ctx.fillRect(0, 0, SIZE, SIZE);

    ctx.fillStyle = "rgba(255,255,255,0.04)";
    for (let x = 0; x < GRID; x++) {
      for (let y = 0; y < GRID; y++) {
        ctx.fillRect(x * CELL + CELL / 2 - 1, y * CELL + CELL / 2 - 1, 2, 2);
      }
    }

    ctx.shadowColor = "#ef4444";
    ctx.shadowBlur = 12;
    ctx.fillStyle = "#ef4444";
    ctx.beginPath();
    ctx.roundRect(
      s.food.x * CELL + 3,
      s.food.y * CELL + 3,
      CELL - 6,
      CELL - 6,
      4,
    );
    ctx.fill();
    ctx.shadowBlur = 0;

    s.snake.forEach((seg, i) => {
      const isHead = i === 0;
      const alpha = isHead ? 1 : Math.max(0.4, 1 - (i / s.snake.length) * 0.6);
      ctx.shadowColor = `rgba(34, 197, 94, ${alpha * 0.6})`;
      ctx.shadowBlur = isHead ? 16 : 6;
      ctx.fillStyle = isHead ? "#22c55e" : `rgba(34, 197, 94, ${alpha})`;
      ctx.beginPath();
      ctx.roundRect(
        seg.x * CELL + 2,
        seg.y * CELL + 2,
        CELL - 4,
        CELL - 4,
        isHead ? 5 : 3,
      );
      ctx.fill();
    });
    ctx.shadowBlur = 0;
  }, []);

  const tick = useCallback(() => {
    const s = stateRef.current;
    if (!s.running) return;

    s.dir = s.nextDir;
    const head = s.snake[0];
    const newHead: Point = { x: head.x, y: head.y };
    if (s.dir === "UP") newHead.y--;
    else if (s.dir === "DOWN") newHead.y++;
    else if (s.dir === "LEFT") newHead.x--;
    else newHead.x++;

    if (
      newHead.x < 0 ||
      newHead.x >= GRID ||
      newHead.y < 0 ||
      newHead.y >= GRID ||
      s.snake.some((seg) => seg.x === newHead.x && seg.y === newHead.y)
    ) {
      s.running = false;
      s.dead = true;
      if (intervalRef.current) clearInterval(intervalRef.current);
      saveBestScoreHigher("snake", s.score);
      setBestScore(getBestScore("snake"));
      setStatus("dead");
      draw();
      return;
    }

    s.snake.unshift(newHead);
    if (newHead.x === s.food.x && newHead.y === s.food.y) {
      s.score++;
      setScore(s.score);
      s.food = randomFood(s.snake);
    } else {
      s.snake.pop();
    }
    draw();
  }, [draw]);

  const startGame = useCallback(() => {
    const initial = [{ x: 10, y: 10 }];
    stateRef.current = {
      snake: initial,
      dir: "RIGHT",
      nextDir: "RIGHT",
      food: randomFood(initial),
      score: 0,
      running: true,
      dead: false,
    };
    setScore(0);
    setStatus("running");
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(tick, INITIAL_SPEED);
    draw();
  }, [tick, draw]);

  useEffect(() => {
    draw();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [draw]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const s = stateRef.current;
      if (!s.running) return;
      const map: Record<string, Dir> = {
        ArrowUp: "UP",
        w: "UP",
        W: "UP",
        ArrowDown: "DOWN",
        s: "DOWN",
        S: "DOWN",
        ArrowLeft: "LEFT",
        a: "LEFT",
        A: "LEFT",
        ArrowRight: "RIGHT",
        d: "RIGHT",
        D: "RIGHT",
      };
      const newDir = map[e.key];
      if (!newDir) return;
      const opposites: Record<Dir, Dir> = {
        UP: "DOWN",
        DOWN: "UP",
        LEFT: "RIGHT",
        RIGHT: "LEFT",
      };
      if (newDir !== opposites[s.dir]) {
        s.nextDir = newDir;
        e.preventDefault();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-4 text-sm">
          <span className="text-muted-foreground">
            Score: <strong className="text-[#22c55e]">{score}</strong>
          </span>
          {bestScore !== null && (
            <span className="text-muted-foreground">
              Best: <strong className="text-primary">{bestScore}</strong>
            </span>
          )}
        </div>
        {status !== "idle" && (
          <button
            type="button"
            data-ocid="snake.restart.button"
            onClick={startGame}
            className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border border-border hover:bg-muted/50 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Restart
          </button>
        )}
      </div>

      <div
        className="relative mx-auto"
        style={{ width: SIZE, maxWidth: "100%" }}
      >
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          className="rounded-xl border border-border block w-full"
          style={{ imageRendering: "pixelated" }}
        />
        {status !== "running" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 rounded-xl">
            {status === "dead" && (
              <p className="text-2xl font-display font-bold text-destructive mb-2">
                Game Over!
              </p>
            )}
            <p className="text-muted-foreground text-sm mb-4">
              {status === "dead" ? `Score: ${score}` : "Use Arrow Keys or WASD"}
            </p>
            <button
              type="button"
              data-ocid="snake.start.button"
              onClick={startGame}
              className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#22c55e] text-black font-display font-bold text-sm hover:bg-[#16a34a] transition-colors"
            >
              <Play className="w-4 h-4" />
              {status === "dead" ? "Play Again" : "Start Game"}
            </button>
          </div>
        )}
      </div>
      <p className="text-center text-xs text-muted-foreground mt-3">
        Arrow Keys or WASD to move
      </p>
    </div>
  );
}
