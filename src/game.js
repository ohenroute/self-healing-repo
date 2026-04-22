export const PLAYER_X = 'X';
export const PLAYER_O = 'O';
export const EMPTY = null;

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6],            // diagonals
];

export function createBoard() {
  return Array(9).fill(EMPTY);
}

export function getWinLines() {
  return WIN_LINES;
}

export function placeMove(board, index, player) {
  if (index < 0 || index > 8) return null;
  if (board[index] !== EMPTY) return null;
  const next = [...board];
  next[index] = player;
  return next;
}

export function checkWinner(board) {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  return null;
}

export function isDraw(board) {
  return !checkWinner(board) && board.every(cell => cell !== EMPTY);
}

export function getAvailableMoves(board) {
  return board.reduce((moves, cell, i) => {
    if (cell === EMPTY) moves.push(i);
    return moves;
  }, []);
}

export function switchPlayer(player) {
  return player === PLAYER_X ? PLAYER_O : PLAYER_X;
}

export function isGameOver(board) {
  return !!checkWinner(board) || isDraw(board);
}
