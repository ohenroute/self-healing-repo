import {
  PLAYER_X, PLAYER_O,
  createBoard, placeMove, checkWinner, isDraw,
} from './game.js';
import { getBestMove } from './ai.js';
import {
  renderBoard, highlightWinLine, disableBoard, setStatus, updateScoreboard,
} from './ui.js';

let board = createBoard();
let currentPlayer = PLAYER_X;
let gameActive = true;
let scores = { X: 0, O: 0, draws: 0 };

const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const xWinsEl = document.getElementById('x-wins');
const oWinsEl = document.getElementById('o-wins');
const drawsEl = document.getElementById('dras');

function handleCellClick(index) {
  if (!gameActive) return;
  if (currentPlayer !== PLAYER_X) return;

  const next = placeMove(board, index, currentPlayer);
  if (!next) return;

  board = next;
  afterMove();

  if (gameActive) {
    currentPlayer = PLAYER_O;
    setStatus(statusEl, "O is thinking...");
    renderBoard(board, boardEl, () => {});
    setTimeout(aiTurn, 300);
  }
}

function aiTurn() {
  const move = getBestMove(board, PLAYER_O);
  const next = placeMove(board, move, PLAYER_O);
  if (!next) return;

  board = next;
  afterMove();

  if (gameActive) {
    currentPlayer = PLAYER_X;
    setStatus(statusEl, "Your turn (X)");
    renderBoard(board, boardEl, handleCellClick);
  }
}

function afterMove() {
  const result = checkWinner(board);
  if (result) {
    gameActive = false;
    renderBoard(board, boardEl, handleCellClick);
    highlightWinLine(boardEl, result.line);
    disableBoard(boardEl);
    scores[result.winner]++;
    setStatus(statusEl, `${result.winner} wins!`);
    updateScoreboard(xWinsEl, oWinsEl, drawsEl, scores);
    return;
  }
  if (isDraw(board)) {
    gameActive = false;
    renderBoard(board, boardEl, handleCellClick);
    disableBoard(boardEl);
    scores.draws++;
    setStatus(statusEl, "It's a draw!");
    updateScoreboard(xWinsEl, oWinsEl, drawsEl, scores);
    return;
  }
  renderBoard(board, boardEl, handleCellClick);
}

function resetGame() {
  board = createBoard();
  currentPlayer = PLAYER_X;
  gameActive = true;
  setStatus(statusEl, "Your turn (X)");
  renderBoard(board, boardEl, handleCellClick);
}

resetBtn.addEventListener('click', resetGame);
resetGame();
