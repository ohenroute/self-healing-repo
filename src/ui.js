import { PLAYER_X, PLAYER_O, EMPTY } from './game.js';

export function renderBoard(board, container, onCellClick) {
  container.innerHTML = '';
  board.forEach((cell, i) => {
    const btn = document.createElement('button');
    btn.className = 'cell';
    btn.dataset.index = i;
    btn.textContent = cell ?? '';
    if (cell === PLAYER_X) btn.classList.add('x');
    if (cell === PLAYER_O) btn.classList.add('o');
    if (cell !== EMPTY) btn.disabled = true;
    btn.addEventListener('click', () => onCellClick(i));
    container.appendChild(btn);
  });
}

export function highlightWinLine(container, line) {
  const cells = container.querySelectorAll('.cell');
  line.forEach(i => cells[i].classList.add('win'));
}

export function disableBoard(container) {
  container.querySelectorAll('.cell').forEach(btn => {
    btn.disabled = true;
  });
}

export function setStatus(el, message) {
  el.textContent = message;
}

export function updateScoreboard(xWinsEl, oWinsEl, drawsEl, scores) {
  xWinsEl.textContent = scores.X;
  oWinsEl.textContent = scores.O;
  drawsEl.textContent = scores.draws;
}
