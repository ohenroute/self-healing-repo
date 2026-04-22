import {
  PLAYER_X, PLAYER_O,
  checkWinner, getAvailableMoves, placeMove, isDraw,
} from './game.js';

function minimax(board, isMaximizing, aiPlayer) {
  const humanPlayer = aiPlayer === PLAYER_X ? PLAYER_O : PLAYER_X;
  const result = checkWinner(board);

  if (result) {
    return result.winner === aiPlayer ? 10 : -10;
  }
  if (isDraw(board)) return 0;

  const moves = getAvailableMoves(board);

  if (isMaximizing) {
    let best = -Infinity;
    for (const move of moves) {
      const next = placeMove(board, move, aiPlayer);
      best = Math.max(best, minimax(next, false, aiPlayer));
    }
    return best;
  } else {
    let best = Infinity;
    for (const move of moves) {
      const next = placeMove(board, move, humanPlayer);
      best = Math.min(best, minimax(next, true, aiPlayer));
    }
    return best;
  }
}

export function getBestMove(board, aiPlayer) {
  const moves = getAvailableMoves(board);
  if (moves.length === 0) return -1;

  let bestScore = -Infinity;
  let bestMove = moves[0];

  for (const move of moves) {
    const next = placeMove(board, move, aiPlayer);
    const score = minimax(next, false, aiPlayer);
    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return bestMove;
}

export function getRandomMove(board) {
  const moves = getAvailableMoves(board);
  if (moves.length === 0) return -1;
  return moves[Math.floor(Math.random() * moves.length)];
}
