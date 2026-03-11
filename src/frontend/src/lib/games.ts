export interface Game {
  id: string;
  title: string;
  category: string;
  color: string;
  emoji: string;
  description: string;
  instructions: string[];
  bgGradient: string;
}

export const GAMES: Game[] = [
  {
    id: "memory",
    title: "Memory Match",
    category: "Puzzle",
    color: "#6366f1",
    emoji: "🧩",
    description: "Flip cards and find all matching pairs as fast as you can!",
    instructions: [
      "Click any card to reveal the emoji underneath.",
      "Click a second card to try to find its match.",
      "If they match, they stay face-up. If not, they flip back.",
      "Find all 8 pairs to win!",
      "Try to beat your best score in fewest moves.",
    ],
    bgGradient: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
  },
  {
    id: "snake",
    title: "Snake",
    category: "Arcade",
    color: "#22c55e",
    emoji: "🐍",
    description:
      "Eat food, grow longer, and avoid crashing into walls or yourself!",
    instructions: [
      "Use Arrow Keys or WASD to control the snake.",
      "Eat the red food to grow longer and earn points.",
      "Avoid hitting the walls or your own tail.",
      "The snake speeds up as you grow longer.",
      "Try to get the highest score possible!",
    ],
    bgGradient: "linear-gradient(135deg, #16a34a 0%, #22c55e 100%)",
  },
  {
    id: "tictactoe",
    title: "Tic-Tac-Toe",
    category: "Strategy",
    color: "#f59e0b",
    emoji: "⭕",
    description: "Outsmart the CPU in this classic strategy game!",
    instructions: [
      "You play as X, the computer plays as O.",
      "Click any empty cell to place your mark.",
      "Get 3 in a row (horizontal, vertical, or diagonal) to win.",
      "The CPU will try its best to block and beat you.",
      "Can you find a way to win every time?",
    ],
    bgGradient: "linear-gradient(135deg, #d97706 0%, #f59e0b 100%)",
  },
  {
    id: "numguess",
    title: "Number Guesser",
    category: "Puzzle",
    color: "#ec4899",
    emoji: "🔢",
    description:
      "Guess the secret number between 1 and 100 in as few tries as possible!",
    instructions: [
      "A secret number between 1 and 100 has been chosen.",
      'Type your guess and click "Guess" or press Enter.',
      "You'll be told if your guess is Too High or Too Low.",
      "Keep guessing until you find the number.",
      "Try to guess it in fewer attempts to beat your best score!",
    ],
    bgGradient: "linear-gradient(135deg, #db2777 0%, #ec4899 100%)",
  },
  {
    id: "reaction",
    title: "Reaction Test",
    category: "Reflex",
    color: "#14b8a6",
    emoji: "⚡",
    description:
      "Test your lightning-fast reflexes — click when it turns green!",
    instructions: [
      'Click "Start" to begin the test.',
      "Wait for the box to turn GREEN — don't click too early!",
      "Click as fast as possible once it turns green.",
      "Your reaction time in milliseconds will be shown.",
      "Take 5 tests to see your average reaction time.",
    ],
    bgGradient: "linear-gradient(135deg, #0d9488 0%, #14b8a6 100%)",
  },
];

export function getGameById(id: string): Game | undefined {
  return GAMES.find((g) => g.id === id);
}

export const CATEGORIES = ["All", "Puzzle", "Arcade", "Strategy", "Reflex"];
