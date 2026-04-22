/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach } from 'vitest';
import {
  renderBoard, highlightWinLine, disableBoard, setStatus, updateScoreboard,
} from '../src/ui.js';
import { PLAYER_X, PLAYER_O, EMPTY, createBoard } from '../src/game.js';

let container;

beforeEach(() => {
  document.body.innerHTML = '<div id="board"></div>';
  container = document.getElementById('board');
});

describe('renderBoard', () => {
  it('creates 9 buttons', () => {
    renderBoard(createBoard(), container, () => {});
    expect(container.querySelectorAll('button').length).toBe(9);
  });

  it('renders X and O text', () => {
    const board = [PLAYER_X, PLAYER_O, EMPTY,
                   EMPTY,    EMPTY,    EMPTY,
                   EMPTY,    EMPTY,    EMPTY];
    renderBoard(board, container, () => {});
    const cells = container.querySelectorAll('button');
    expect(cells[0].textContent).toBe('X');
    expect(cells[1].textContent).toBe('O');
    expect(cells[2].textContent).toBe('');
  });

  it('disables occupied cells', () => {
    const board = [PLAYER_X, EMPTY, EMPTY,
                   EMPTY,    EMPTY, EMPTY,
                   EMPTY,    EMPTY, EMPTY];
    renderBoard(board, container, () => {});
    const cells = container.querySelectorAll('button');
    expect(cells[0].disabled).toBe(true);
    expect(cells[1].disabled).toBe(false);
  });

  it('adds class "x" to X cells', () => {
    const board = [PLAYER_X, EMPTY, EMPTY,
                   EMPTY,    EMPTY, EMPTY,
                   EMPTY,    EMPTY, EMPTY];
    renderBoard(board, container, () => {});
    expect(container.querySelectorAll('button')[0].classList.contains('x')).toBe(true);
  });

  it('adds class "o" to O cells', () => {
    const board = [EMPTY, PLAYER_O, EMPTY,
                   EMPTY, EMPTY,    EMPTY,
                   EMPTY, EMPTY,    EMPTY];
    renderBoard(board, container, () => {});
    expect(container.querySelectorAll('button')[1].classList.contains('o')).toBe(true);
  });

  it('fires callback on click with correct index', () => {
    let clicked = -1;
    renderBoard(createBoard(), container, (i) => { clicked = i; });
    container.querySelectorAll('button')[4].click();
    expect(clicked).toBe(4);
  });

  it('clears previous content before re-rendering', () => {
    renderBoard(createBoard(), container, () => {});
    renderBoard(createBoard(), container, () => {});
    expect(container.querySelectorAll('button').length).toBe(9);
  });

  it('sets data-index attribute', () => {
    renderBoard(createBoard(), container, () => {});
    const cells = container.querySelectorAll('button');
    expect(cells[3].dataset.index).toBe('3');
  });
});

describe('highlightWinLine', () => {
  it('adds "win" class to the winning cells', () => {
    renderBoard(createBoard(), container, () => {});
    highlightWinLine(container, [0, 1, 2]);
    const cells = container.querySelectorAll('button');
    expect(cells[0].classList.contains('win')).toBe(true);
    expect(cells[1].classList.contains('win')).toBe(true);
    expect(cells[2].classList.contains('win')).toBe(true);
    expect(cells[3].classList.contains('win')).toBe(false);
  });
});

describe('disableBoard', () => {
  it('disables all cells', () => {
    renderBoard(createBoard(), container, () => {});
    disableBoard(container);
    container.querySelectorAll('button').forEach(btn => {
      expect(btn.disabled).toBe(true);
    });
  });
});

describe('setStatus', () => {
  it('sets text content of the element', () => {
    const el = document.createElement('div');
    setStatus(el, 'Hello');
    expect(el.textContent).toBe('Hello');
  });
});

describe('updateScoreboard', () => {
  it('updates scoreboard elements', () => {
    const xEl = document.createElement('span');
    const oEl = document.createElement('span');
    const dEl = document.createElement('span');
    updateScoreboard(xEl, oEl, dEl, { X: 3, O: 1, draws: 2 });
    expect(xEl.textContent).toBe('3');
    expect(oEl.textContent).toBe('1');
    expect(dEl.textContent).toBe('2');
  });
});
