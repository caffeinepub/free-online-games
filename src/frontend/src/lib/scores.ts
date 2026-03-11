const PREFIX = "fog_score_";

export function getBestScore(gameId: string): number | null {
  const val = localStorage.getItem(`${PREFIX}best_${gameId}`);
  return val !== null ? Number(val) : null;
}

export function saveBestScore(gameId: string, score: number): void {
  const current = getBestScore(gameId);
  if (current === null || score < current) {
    localStorage.setItem(`${PREFIX}best_${gameId}`, String(score));
  }
}

export function saveBestScoreHigher(gameId: string, score: number): void {
  const current = getBestScore(gameId);
  if (current === null || score > current) {
    localStorage.setItem(`${PREFIX}best_${gameId}`, String(score));
  }
}

export function getScores(gameId: string): number[] {
  const val = localStorage.getItem(`${PREFIX}history_${gameId}`);
  if (!val) return [];
  try {
    return JSON.parse(val) as number[];
  } catch {
    return [];
  }
}

export function saveScore(gameId: string, score: number): void {
  const scores = getScores(gameId);
  scores.unshift(score);
  const trimmed = scores.slice(0, 10);
  localStorage.setItem(`${PREFIX}history_${gameId}`, JSON.stringify(trimmed));
}
