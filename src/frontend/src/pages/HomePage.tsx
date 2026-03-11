import { CategoryFilter } from "@/components/CategoryFilter";
import { GameCard } from "@/components/GameCard";
import { CATEGORIES, GAMES } from "@/lib/games";
import { Gamepad2, Trophy, Zap } from "lucide-react";
import { useState } from "react";

export function HomePage() {
  const [category, setCategory] = useState("All");

  const filtered =
    category === "All" ? GAMES : GAMES.filter((g) => g.category === category);

  return (
    <main>
      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-[10%] w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-10 right-[10%] w-80 h-80 rounded-full bg-accent/5 blur-3xl" />
        </div>
        <div className="container mx-auto px-4 text-center relative">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6">
            <Zap className="w-3.5 h-3.5" />
            <span>No downloads. No sign-ups. Just play.</span>
          </div>
          <h1 className="font-heading font-extrabold text-5xl md:text-7xl tracking-tight mb-4 leading-none">
            Play Free Games
            <br />
            <span className="text-primary">Instantly.</span>
          </h1>
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8">
            A collection of fun browser-based mini-games. Challenge yourself,
            beat your high scores, and have a blast — all in your browser.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Gamepad2 className="w-4 h-4 text-primary" />
              <span>{GAMES.length} games available</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-secondary" />
              <span>High score tracking</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-accent" />
              <span>{CATEGORIES.length - 1} categories</span>
            </div>
          </div>
        </div>
      </section>

      {/* Games Grid */}
      <section className="container mx-auto px-4 pb-20">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <h2 className="font-display font-bold text-2xl">All Games</h2>
          <CategoryFilter selected={category} onChange={setCategory} />
        </div>

        {filtered.length === 0 ? (
          <div
            data-ocid="games.empty_state"
            className="text-center py-16 text-muted-foreground"
          >
            <Gamepad2 className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="text-lg">No games in this category yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((game, i) => (
              <GameCard key={game.id} game={game} index={i + 1} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
