import { getBestScore, saveBestScore } from "@/lib/scores";
import { RefreshCw } from "lucide-react";
import { useRef, useState } from "react";

function newSecret() {
  return Math.floor(Math.random() * 100) + 1;
}

export function NumberGuesser() {
  const secretRef = useRef(newSecret());
  const [input, setInput] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<{
    text: string;
    type: "hint" | "win" | "idle";
  }>({ text: "Guess a number between 1 and 100", type: "idle" });
  const [won, setWon] = useState(false);
  const [history, setHistory] = useState<{ guess: number; hint: string }[]>([]);
  const best = getBestScore("numguess");
  const [bestScore, setBestScore] = useState(best);

  const restart = () => {
    secretRef.current = newSecret();
    setInput("");
    setAttempts(0);
    setFeedback({ text: "Guess a number between 1 and 100", type: "idle" });
    setWon(false);
    setHistory([]);
  };

  const submit = () => {
    const guess = Number.parseInt(input, 10);
    if (Number.isNaN(guess) || guess < 1 || guess > 100) {
      setFeedback({ text: "Enter a number between 1 and 100", type: "hint" });
      return;
    }
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);
    setInput("");

    if (guess === secretRef.current) {
      setFeedback({
        text: `🎉 Correct! You got it in ${newAttempts} attempt${
          newAttempts > 1 ? "s" : ""
        }!`,
        type: "win",
      });
      setWon(true);
      saveBestScore("numguess", newAttempts);
      setBestScore(getBestScore("numguess"));
      setHistory((h) => [{ guess, hint: "✅ Correct!" }, ...h]);
    } else {
      const hint = guess < secretRef.current ? "📈 Too Low!" : "📉 Too High!";
      setFeedback({ text: hint, type: "hint" });
      setHistory((h) => [{ guess, hint }, ...h]);
    }
  };

  const feedbackColor =
    feedback.type === "win"
      ? "text-primary"
      : feedback.type === "hint"
        ? "text-[#ec4899]"
        : "text-muted-foreground";

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="text-sm text-muted-foreground">
          Attempts: <strong className="text-foreground">{attempts}</strong>
          {bestScore !== null && (
            <span className="ml-3">
              Best: <strong className="text-primary">{bestScore}</strong>
            </span>
          )}
        </div>
        <button
          type="button"
          data-ocid="numguess.restart.button"
          onClick={restart}
          className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border border-border hover:bg-muted/50 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          New Game
        </button>
      </div>

      <div className="text-center mb-6">
        <p
          className={`font-display font-bold text-2xl mb-1 transition-colors ${feedbackColor}`}
        >
          {feedback.text}
        </p>
        {won && bestScore !== null && (
          <p className="text-sm text-muted-foreground">
            🏆 Best: {bestScore} attempts
          </p>
        )}
      </div>

      {!won && (
        <div className="flex gap-2 max-w-xs mx-auto mb-6">
          <input
            data-ocid="numguess.input"
            type="number"
            min={1}
            max={100}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
            placeholder="1 – 100"
            className="flex-1 px-3 py-2 rounded-lg border border-border bg-muted/30 text-foreground text-center font-display font-bold text-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <button
            type="button"
            data-ocid="numguess.submit.button"
            onClick={submit}
            className="px-5 py-2 rounded-lg bg-[#ec4899] text-white font-display font-bold text-sm hover:bg-[#db2777] transition-colors"
          >
            Guess!
          </button>
        </div>
      )}

      {history.length > 0 && (
        <div className="max-w-xs mx-auto">
          <p className="text-xs text-muted-foreground mb-2">
            Previous guesses:
          </p>
          <div className="space-y-1 max-h-36 overflow-y-auto">
            {history.map((h) => (
              <div
                key={`${h.guess}-${h.hint}`}
                className="flex justify-between text-sm px-3 py-1.5 rounded-lg bg-muted/30"
              >
                <span className="font-bold">{h.guess}</span>
                <span className="text-muted-foreground">{h.hint}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
