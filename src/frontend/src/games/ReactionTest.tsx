import {
  getBestScore,
  getScores,
  saveBestScore,
  saveScore,
} from "@/lib/scores";
import { RefreshCw, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type GameState = "idle" | "waiting" | "ready" | "result" | "early";

interface ScoreEntry {
  ms: number;
  key: string;
}

export function ReactionTest() {
  const [state, setState] = useState<GameState>("idle");
  const [reactionTime, setReactionTime] = useState<number | null>(null);
  const [scores, setScores] = useState<ScoreEntry[]>(() =>
    getScores("reaction")
      .slice(0, 5)
      .map((ms, i) => ({ ms, key: `init-${i}` })),
  );
  const [bestScore, setBestScore] = useState(() => getBestScore("reaction"));
  const startRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const attemptRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const startTest = () => {
    setState("waiting");
    setReactionTime(null);
    const delay = 2000 + Math.random() * 5000;
    timerRef.current = setTimeout(() => {
      startRef.current = Date.now();
      setState("ready");
    }, delay);
  };

  const handleBoxClick = () => {
    if (state === "idle" || state === "result" || state === "early") {
      startTest();
      return;
    }
    if (state === "waiting") {
      if (timerRef.current) clearTimeout(timerRef.current);
      setState("early");
      return;
    }
    if (state === "ready") {
      const rt = Date.now() - startRef.current;
      attemptRef.current += 1;
      setReactionTime(rt);
      setState("result");
      saveScore("reaction", rt);
      saveBestScore("reaction", rt);
      const updated = getScores("reaction")
        .slice(0, 5)
        .map((ms, i) => ({ ms, key: `attempt-${attemptRef.current - i}` }));
      setScores(updated);
      setBestScore(getBestScore("reaction"));
    }
  };

  const avg =
    scores.length > 0
      ? Math.round(scores.reduce((a, b) => a + b.ms, 0) / scores.length)
      : null;

  const boxStyles = {
    idle: "bg-muted/40 border-border hover:bg-muted/60",
    waiting: "bg-[#ef4444]/20 border-[#ef4444]/40",
    ready:
      "bg-[#22c55e] border-[#22c55e] shadow-[0_0_40px_rgba(34,197,94,0.5)]",
    result: "bg-primary/20 border-primary/40 hover:bg-primary/30",
    early: "bg-[#f59e0b]/20 border-[#f59e0b]/40 hover:bg-[#f59e0b]/30",
  };

  const idleLabel = {
    idle: "Click to start the test",
    waiting: "Wait for green, then click!",
    ready: "Click now!",
    result: "Click to try again",
    early: "Click to try again",
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="text-sm">
          {bestScore !== null && (
            <span className="text-muted-foreground">
              Best: <strong className="text-primary">{bestScore}ms</strong>
            </span>
          )}
          {avg !== null && (
            <span className="ml-3 text-muted-foreground">
              Avg: <strong className="text-foreground">{avg}ms</strong>
            </span>
          )}
        </div>
        {state !== "idle" && (
          <button
            type="button"
            data-ocid="reaction.restart.button"
            onClick={() => {
              if (timerRef.current) clearTimeout(timerRef.current);
              setState("idle");
              setReactionTime(null);
            }}
            className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border border-border hover:bg-muted/50 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset
          </button>
        )}
      </div>

      <button
        type="button"
        data-ocid="reaction.target.canvas_target"
        onClick={handleBoxClick}
        aria-label={idleLabel[state]}
        className={`w-full relative rounded-2xl border-2 transition-all duration-100 flex flex-col items-center justify-center min-h-[200px] select-none cursor-pointer ${boxStyles[state]}`}
      >
        {state === "idle" && (
          <div className="text-center pointer-events-none">
            <Zap className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground mb-2">
              Click anywhere to start
            </p>
            <p className="text-xs text-muted-foreground/60">
              Wait for green, then click as fast as you can!
            </p>
          </div>
        )}
        {state === "waiting" && (
          <div className="text-center pointer-events-none">
            <p className="font-display font-bold text-2xl text-[#ef4444]">
              Wait...
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Get ready to click!
            </p>
          </div>
        )}
        {state === "ready" && (
          <div className="text-center pointer-events-none">
            <p className="font-display font-extrabold text-4xl text-black">
              CLICK NOW!
            </p>
          </div>
        )}
        {state === "result" && reactionTime !== null && (
          <div className="text-center pointer-events-none">
            <p className="font-display font-extrabold text-5xl text-primary mb-1">
              {reactionTime}
              <span className="text-2xl ml-1">ms</span>
            </p>
            <p className="text-muted-foreground mb-3">
              {reactionTime < 200
                ? "⚡ Incredible reflexes!"
                : reactionTime < 300
                  ? "🎯 Great reaction!"
                  : reactionTime < 400
                    ? "👍 Good job!"
                    : "🐢 Keep practicing!"}
            </p>
            <p className="text-sm text-muted-foreground">Click to try again</p>
          </div>
        )}
        {state === "early" && (
          <div className="text-center pointer-events-none">
            <p className="font-display font-bold text-2xl text-[#f59e0b] mb-1">
              Too Soon! ⚠️
            </p>
            <p className="text-sm text-muted-foreground mb-2">
              Wait for the green before clicking
            </p>
            <p className="text-sm text-muted-foreground">Click to try again</p>
          </div>
        )}
      </button>

      {scores.length > 0 && (
        <div className="mt-4">
          <p className="text-xs text-muted-foreground mb-2">
            Last {scores.length} attempts:
          </p>
          <div className="flex gap-2 flex-wrap">
            {scores.map((entry) => (
              <div
                key={entry.key}
                className="px-3 py-1 rounded-lg bg-muted/40 text-sm font-display font-semibold"
              >
                {entry.ms}ms
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
