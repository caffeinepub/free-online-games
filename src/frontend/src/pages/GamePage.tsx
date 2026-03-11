import { MemoryGame } from "@/games/MemoryGame";
import { NumberGuesser } from "@/games/NumberGuesser";
import { ReactionTest } from "@/games/ReactionTest";
import { SnakeGame } from "@/games/SnakeGame";
import { TicTacToe } from "@/games/TicTacToe";
import { getGameById } from "@/lib/games";
import { getBestScore } from "@/lib/scores";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";

function GameComponent({ id }: { id: string }) {
  switch (id) {
    case "memory":
      return <MemoryGame />;
    case "snake":
      return <SnakeGame />;
    case "tictactoe":
      return <TicTacToe />;
    case "numguess":
      return <NumberGuesser />;
    case "reaction":
      return <ReactionTest />;
    default:
      return <p className="text-muted-foreground">Game not found.</p>;
  }
}

export function GamePage() {
  const { id } = useParams<{ id: string }>();
  const [instructionsOpen, setInstructionsOpen] = useState(false);

  if (!id) return null;
  const game = getGameById(id);
  if (!game)
    return (
      <main className="container mx-auto px-4 py-16 text-center">
        <p className="text-muted-foreground text-lg">Game not found.</p>
        <Link to="/" className="text-primary hover:underline mt-4 inline-block">
          ← Back to home
        </Link>
      </main>
    );

  const best = getBestScore(id);

  const categoryColors: Record<string, string> = {
    Puzzle: "bg-[#6366f1]/20 text-[#a5b4fc]",
    Arcade: "bg-[#22c55e]/20 text-[#86efac]",
    Strategy: "bg-[#f59e0b]/20 text-[#fcd34d]",
    Reflex: "bg-[#14b8a6]/20 text-[#5eead4]",
  };
  const catStyle =
    categoryColors[game.category] ?? "bg-muted text-muted-foreground";

  return (
    <main className="container mx-auto px-4 py-8 max-w-3xl">
      <div className="mb-6">
        <Link
          to="/"
          data-ocid="nav.back.button"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to Games
        </Link>
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-4xl">{game.emoji}</span>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="font-heading font-extrabold text-3xl">
                {game.title}
              </h1>
              <span
                className={`text-xs font-medium px-2 py-0.5 rounded-full ${catStyle}`}
              >
                {game.category}
              </span>
            </div>
            <p className="text-muted-foreground text-sm">{game.description}</p>
          </div>
        </div>
        {best !== null && (
          <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
            <span className="text-sm">🏆</span>
            <span className="text-sm text-primary font-semibold">
              Best Score: {best}
            </span>
          </div>
        )}
      </div>

      {/* Instructions Accordion */}
      <div className="mb-6 rounded-xl border border-border overflow-hidden">
        <button
          type="button"
          className="w-full flex items-center justify-between px-4 py-3 bg-card hover:bg-muted/30 transition-colors text-left"
          onClick={() => setInstructionsOpen((o) => !o)}
          aria-expanded={instructionsOpen}
        >
          <span className="font-display font-semibold text-sm">
            📋 How to Play
          </span>
          <ChevronDown
            className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${
              instructionsOpen ? "rotate-180" : ""
            }`}
          />
        </button>
        {instructionsOpen && (
          <div className="px-4 py-3 bg-card/50 border-t border-border">
            <ol className="space-y-1.5">
              {game.instructions.map((step) => (
                <li
                  key={step}
                  className="flex gap-2 text-sm text-muted-foreground"
                >
                  <span className="font-bold text-primary shrink-0">•</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      {/* Game Area */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <GameComponent id={id} />
      </div>
    </main>
  );
}
