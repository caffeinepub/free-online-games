import { RefreshCw } from "lucide-react";
import { useCallback, useState } from "react";

type Cell = "X" | "O" | null;
type Board = Cell[];

function checkWinner(b: Board): Cell | "draw" | null {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (const [a, c, d] of lines) {
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return b[a]!;
  }
  if (b.every(Boolean)) return "draw";
  return null;
}

function minimax(board: Board, isMax: boolean): number {
  const result = checkWinner(board);
  if (result === "O") return 10;
  if (result === "X") return -10;
  if (result === "draw") return 0;
  const scores: number[] = [];
  board.forEach((cell, i) => {
    if (!cell) {
      board[i] = isMax ? "O" : "X";
      scores.push(minimax(board, !isMax));
      board[i] = null;
    }
  });
  return isMax ? Math.max(...scores) : Math.min(...scores);
}

function cpuMove(board: Board): number {
  let best = Number.NEGATIVE_INFINITY;
  let move = -1;
  board.forEach((cell, i) => {
    if (!cell) {
      board[i] = "O";
      const score = minimax(board, false);
      board[i] = null;
      if (score > best) {
        best = score;
        move = i;
      }
    }
  });
  return move;
}

const CELL_KEYS = ["c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8"];

export function TicTacToe() {
  const [board, setBoard] = useState<Board>(Array(9).fill(null));
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [draws, setDraws] = useState(0);
  const [gameOver, setGameOver] = useState<string | null>(null);
  const [playerTurn, setPlayerTurn] = useState(true);

  const restart = useCallback(() => {
    setBoard(Array(9).fill(null));
    setGameOver(null);
    setPlayerTurn(true);
  }, []);

  const handleClick = (idx: number) => {
    if (!playerTurn || board[idx] || gameOver) return;
    const newBoard = [...board];
    newBoard[idx] = "X";
    const result = checkWinner(newBoard);
    if (result) {
      setBoard(newBoard);
      if (result === "X") {
        setWins((w) => w + 1);
        setGameOver("You Win! 🎉");
      } else if (result === "draw") {
        setDraws((d) => d + 1);
        setGameOver("It's a Draw!");
      }
      return;
    }
    setPlayerTurn(false);
    const cpu = cpuMove([...newBoard]);
    if (cpu !== -1) {
      newBoard[cpu] = "O";
      const res2 = checkWinner(newBoard);
      setBoard([...newBoard]);
      if (res2 === "O") {
        setLosses((l) => l + 1);
        setGameOver("CPU Wins! 🤖");
      } else if (res2 === "draw") {
        setDraws((d) => d + 1);
        setGameOver("It's a Draw!");
      } else setPlayerTurn(true);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-center gap-6 mb-4">
        <div className="text-center">
          <div className="text-xl font-bold text-[#22c55e]">{wins}</div>
          <div className="text-xs text-muted-foreground">Wins</div>
        </div>
        <div className="text-center">
          <div className="text-xl font-bold text-muted-foreground">{draws}</div>
          <div className="text-xs text-muted-foreground">Draws</div>
        </div>
        <div className="text-center">
          <div className="text-xl font-bold text-destructive">{losses}</div>
          <div className="text-xs text-muted-foreground">Losses</div>
        </div>
      </div>

      <div className="text-center mb-4 h-8">
        {gameOver ? (
          <span className="font-display font-bold text-lg text-primary">
            {gameOver}
          </span>
        ) : (
          <span className="text-sm text-muted-foreground">
            {playerTurn ? "Your turn (X)" : "CPU is thinking..."}
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 max-w-[240px] mx-auto mb-4">
        {board.map((cell, i) => (
          <button
            key={CELL_KEYS[i]}
            type="button"
            data-ocid={`tictactoe.cell.${i + 1}`}
            onClick={() => handleClick(i)}
            className={`aspect-square rounded-xl text-3xl font-bold flex items-center justify-center border-2 transition-all duration-150 ${
              cell === "X"
                ? "text-primary border-primary/40 bg-primary/10"
                : cell === "O"
                  ? "text-[#f59e0b] border-[#f59e0b]/40 bg-[#f59e0b]/10"
                  : "border-border bg-card hover:bg-muted/50 hover:border-primary/40 cursor-pointer"
            }`}
          >
            {cell}
          </button>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          data-ocid="tictactoe.restart.button"
          onClick={restart}
          className="flex items-center gap-1.5 text-sm px-4 py-2 rounded-lg border border-border hover:bg-muted/50 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          New Game
        </button>
      </div>
    </div>
  );
}
