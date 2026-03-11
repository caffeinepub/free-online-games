import { getBestScore, saveBestScore } from "@/lib/scores";
import { RefreshCw, Trophy } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const EMOJIS = ["🎮", "🎯", "🏆", "🎪", "🎭", "🎨", "🎸", "🎺"];

interface Card {
  id: number;
  emoji: string;
  flipped: boolean;
  matched: boolean;
}

function shuffleCards(): Card[] {
  const pairs = [...EMOJIS, ...EMOJIS];
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }
  return pairs.map((emoji, id) => ({
    id,
    emoji,
    flipped: false,
    matched: false,
  }));
}

export function MemoryGame() {
  const [cards, setCards] = useState<Card[]>(shuffleCards);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);
  const [won, setWon] = useState(false);
  const [locked, setLocked] = useState(false);

  const best = getBestScore("memory");

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const restart = useCallback(() => {
    setCards(shuffleCards());
    setFlipped([]);
    setMoves(0);
    setSeconds(0);
    setRunning(false);
    setWon(false);
    setLocked(false);
  }, []);

  const handleClick = (cardId: number) => {
    if (locked || won) return;
    const card = cards[cardId];
    if (card.flipped || card.matched) return;

    if (!running) setRunning(true);

    const newFlipped = [...flipped, cardId];
    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, flipped: true } : c)),
    );
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setLocked(true);
      setMoves((m) => m + 1);
      const [a, b] = newFlipped;
      if (cards[a].emoji === cards[b].emoji) {
        setCards((prev) =>
          prev.map((c) =>
            c.id === a || c.id === b ? { ...c, matched: true } : c,
          ),
        );
        setFlipped([]);
        setLocked(false);
        setCards((prev) => {
          const allMatched = prev.every((c) =>
            c.id === a || c.id === b ? true : c.matched,
          );
          if (allMatched) {
            setWon(true);
            setRunning(false);
            saveBestScore("memory", moves + 1);
          }
          return prev;
        });
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === a || c.id === b ? { ...c, flipped: false } : c,
            ),
          );
          setFlipped([]);
          setLocked(false);
        }, 900);
      }
    }
  };

  const matchedCount = cards.filter((c) => c.matched).length / 2;

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-4 text-sm">
          <span className="text-muted-foreground">
            Moves: <strong className="text-foreground">{moves}</strong>
          </span>
          <span className="text-muted-foreground">
            Time: <strong className="text-foreground">{seconds}s</strong>
          </span>
          <span className="text-muted-foreground">
            Pairs: <strong className="text-primary">{matchedCount}/8</strong>
          </span>
        </div>
        <button
          type="button"
          data-ocid="memory.restart.button"
          onClick={restart}
          className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg border border-border hover:bg-muted/50 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Restart
        </button>
      </div>

      {won && (
        <div className="mb-4 p-4 rounded-xl bg-primary/10 border border-primary/30 text-center">
          <Trophy className="w-8 h-8 text-primary mx-auto mb-2" />
          <p className="font-display font-bold text-lg text-primary">
            You Won! 🎉
          </p>
          <p className="text-sm text-muted-foreground">
            {moves} moves in {seconds}s
          </p>
          {best !== null && (
            <p className="text-xs text-muted-foreground mt-1">
              Best: {best} moves
            </p>
          )}
        </div>
      )}

      <div className="grid grid-cols-4 gap-2 max-w-sm mx-auto">
        {cards.map((card) => (
          <button
            key={card.id}
            type="button"
            data-ocid={`memory.card.${card.id + 1}`}
            onClick={() => handleClick(card.id)}
            className={`aspect-square rounded-xl text-3xl font-bold flex items-center justify-center transition-all duration-300 border-2 select-none ${
              card.matched
                ? "bg-primary/20 border-primary/40 scale-95"
                : card.flipped
                  ? "bg-card border-primary/60"
                  : "bg-muted border-border hover:border-primary/40 hover:bg-muted/80 cursor-pointer"
            }`}
          >
            {card.flipped || card.matched ? card.emoji : "?"}
          </button>
        ))}
      </div>
    </div>
  );
}
