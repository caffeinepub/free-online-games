import type { Game } from "@/lib/games";
import { getBestScore } from "@/lib/scores";
import { Play } from "lucide-react";
import { Link } from "react-router-dom";

interface GameCardProps {
  game: Game;
  index: number;
}

export function GameCard({ game, index }: GameCardProps) {
  const best = getBestScore(game.id);
  const categoryColors: Record<string, string> = {
    Puzzle: "bg-[#6366f1]/20 text-[#a5b4fc]",
    Arcade: "bg-[#22c55e]/20 text-[#86efac]",
    Strategy: "bg-[#f59e0b]/20 text-[#fcd34d]",
    Reflex: "bg-[#14b8a6]/20 text-[#5eead4]",
  };
  const catStyle =
    categoryColors[game.category] ?? "bg-muted text-muted-foreground";

  return (
    <div
      data-ocid={`game.card.${index}`}
      className="group relative bg-card border border-border rounded-xl overflow-hidden card-hover cursor-pointer"
    >
      {/* Thumbnail */}
      <div
        className="relative h-44 flex items-center justify-center overflow-hidden"
        style={{ background: game.bgGradient }}
      >
        <div className="absolute inset-0 scanline opacity-40" />
        <span className="text-7xl animate-float drop-shadow-2xl select-none">
          {game.emoji}
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-bold text-lg text-foreground leading-tight">
            {game.title}
          </h3>
          <span
            className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${catStyle}`}
          >
            {game.category}
          </span>
        </div>
        <p className="text-sm text-muted-foreground mb-3 leading-relaxed line-clamp-2">
          {game.description}
        </p>
        {best !== null && (
          <p className="text-xs text-muted-foreground mb-3">
            🏆 Best: <span className="text-primary font-semibold">{best}</span>
          </p>
        )}
        <Link
          to={`/games/${game.id}`}
          data-ocid={`game.play.button.${index}`}
          className="flex items-center justify-center gap-2 w-full py-2 rounded-lg font-display font-semibold text-sm transition-all duration-200 bg-primary/10 text-primary border border-primary/30 hover:bg-primary hover:text-primary-foreground hover:glow-primary"
        >
          <Play className="w-4 h-4" />
          Play Now
        </Link>
      </div>
    </div>
  );
}
