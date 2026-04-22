import { describe, it, expect } from 'vitest';
import {
  PLAYER_X, PLAYER_O, EMPTY,
  createBoard, placeMove, checkWinner, isDraw,
  getAvailableMoves, switchPlayer, isGameOver, getWinLines,
} from '../src/game.js';

describe('createBoard', () => {
  it('returns an array of 9 empty cells', () => {
    const board = createBoard();
    expect(board).toHaveLength(9);
    expect(board.every(c => c === EMPTY)).toBe(true);
  });

  it('returns a new array each call', () => {
    const a = createBoard();
    const b = createBoard();
    expect(a).not.toBe(b);
  });
});

describe('placeMove', () => {
  it('places a marker on an empty cell', () => {
    const board = createBoard();
    const next = placeMove(board, 1, PLAYER_X);
    expect(next[1]).toBe(PLAYER_X);
  });

  it('does not mutate the original board', () => {
    const board = createBoard();
    placeMove(board, 4, PLAYER_O);
    expect(board[4]).toBe(EMPTY);
  });

  it('returns null for an occupied cell', () => {
    const board = createBoard();
    const next = placeMove(board, 0, PLAYER_X);
    expect(placeMove(next, 0, PLAYER_O)).toBeNull();
  });

  it('returns null for out-of-bounds negative index', () => {
    expect(placeMove(createBoard(), -1, PLAYER_X)).toBeNull();
  });

  it('returns null for out-of-bounds high index', () => {
    expect(placeMove(createBoard(), 9, PLAYER_X)).toBeNull();
  });

  it('preserves other cells', () => {
    let board = createBoard();
    board = placeMove(board, 0, PLAYER_X);
    board = placeMove(board, 4, PLAYER_O);
    expect(board[0]).toBe(PLAYER_X);
    expect(board[4]).toBe(PLAYER_O);
    expect(board[1]).toBe(EMPTY);
  });
});

describe('checkWinner', () => {
  it('returns null on empty board', () => {
    expect(checkWinner(createBoard())).toBeNull();
  });

  it('detects a row win', () => {
    const board = [PLAYER_X, PLAYER_X, PLAYER_X,
                   EMPTY,    PLAYER_O, PLAYER_O,
                   EMPTY,    EMPTY,    EMPTY];
    const result = checkWinner(board);
    expect(result.winner).toBe(PLAYER_X);
    expect(result.line).toEqual([0, 1, 2]);
  });

  it('detects middle row win', () => {
    const board = [EMPTY,    EMPTY,    EMPTY,
                   PLAYER_O, PLAYER_O, PLAYER_O,
                   PLAYER_X, PLAYER_X, EMPTY];
    expect(checkWinner(board).winner).toBe(PLAYER_O);
    expect(checkWinner(board).line).toEqual([3, 4, 5]);
  });

  it('detects bottom row win', () => {
    const board = [PLAYER_X, PLAYER_O, EMPTY,
                   EMPTY,    PLAYER_X, EMPTY,
                   PLAYER_O, PLAYER_O, PLAYER_O];
    expect(checkWinner(board).winner).toBe(PLAYER_O);
    expect(checkWinner(board).line).toEqual([6, 7, 8]);
  });

  it('detects a column win', () => {
    const board = [PLAYER_O, PLAYER_X, EMPTY,
                   PLAYER_O, PLAYER_X, EMPTY,
                   PLAYER_O, EMPTY,    EMPTY];
    expect(checkWinner(board).winner).toBe(PLAYER_O);
    expect(checkWinner(board).line).toEqual([0, 3, 6]);
  });

  it('detects middle column win', () => {
    const board = [EMPTY,    PLAYER_X, PLAYER_O,
                   EMPTY,    PLAYER_X, EMPTY,
                   EMPTY,    PLAYER_X, PLAYER_O];
    expect(checkWinner(board).winner).toBe(PLAYER_X);
    expect(checkWinner(board).line).toEqual([1, 4, 7]);
  });

  it('detects right column win', () => {
    const board = [EMPTY,    EMPTY,    PLAYER_X,
                   PLAYER_O, EMPTY,    PLAYER_X,
                   EMPTY,    PLAYER_O, PLAYER_X];
    expect(checkWinner(board).winner).toBe(PLAYER_X);
    expect(checkWinner(board).line).toEqual([2, 5, 8]);
  });

  it('detects main diagonal win', () => {
    const board = [PLAYER_X, PLAYER_O, EMPTY,
                   EMPTY,    PLAYER_X, PLAYER_O,
                   EMPTY,    EMPTY,    PLAYER_X];
    expect(checkWinner(board).winner).toBe(PLAYER_X);
    expect(checkWinner(board).line).toEqual([0, 4, 8]);
  });

  it('detects anti-diagonal win', () => {
    const board = [EMPTY,    EMPTY,    PLAYER_O,
                   EMPTY,    PLAYER_O, PLAYER_X,
                   PLAYER_O, PLAYER_X, EMPTY];
    expect(checkWinner(board).winner).toBe(PLAYER_O);
    expect(checkWinner(board).line).toEqual([2, 4, 6]);
  });

  it('returns null when no winner yet', () => {
    const board = [PLAYER_X, PLAYER_O, EMPTY,
                   EMPTY,    PLAYER_X, EMPTY,
                   EMPTY,    EMPTY,    EMPTY];
    expect(checkWinner(board)).toBeNull();
  });
});

describe('isDraw', () => {
  it('returns false on empty board', () => {
    expect(isDraw(createBoard())).toBe(false);
  });

  it('returns false when there is a winner', () => {
    const board = [PLAYER_X, PLAYER_X, PLAYER_X,
                   PLAYER_O, PLAYER_O, EMPTY,
                   EMPTY,    EMPTY,    EMPTY];
    expect(isDraw(board)).toBe(false);
  });

  it('returns true on a full board with no winner', () => {
    const board = [PLAYER_X, PLAYER_O, PLAYER_X,
                   PLAYER_X, PLAYER_O, PLAYER_O,
                   PLAYER_O, PLAYER_X, PLAYER_X];
    expect(isDraw(board)).toBe(true);
  });

  it('returns false on a full board with a winner', () => {
    const board = [PLAYER_X, PLAYER_X, PLAYER_X,
                   PLAYER_O, PLAYER_O, PLAYER_X,
                   PLAYER_O, PLAYER_X, PLAYER_O];
    expect(isDraw(board)).toBe(false);
  });
});

describe('getAvailableMoves', () => {
  it('returns all indices for empty board', () => {
    expect(getAvailableMoves(createBoard())).toEqual([0,1,2,3,4,5,6,7,8]);
  });

  it('returns only empty indices', () => {
    const board = [PLAYER_X, EMPTY, PLAYER_O,
                   EMPTY,    EMPTY, EMPTY,
                   EMPTY,    EMPTY, EMPTY];
    const moves = getAvailableMoves(board);
    expect(moves).not.toContain(0);
    expect(moves).not.toContain(2);
    expect(moves).toContain(1);
    expect(moves).toHaveLength(7);
  });

  it('returns empty array for full board', () => {
    const board = [PLAYER_X, PLAYER_O, PLAYER_X,
                   PLAYER_X, PLAYER_O, PLAYER_O,
                   PLAYER_O, PLAYER_X, PLAYER_X];
    expect(getAvailableMoves(board)).toEqual([]);
  });
});

describe('switchPlayer', () => {
  it('switches X to O', () => {
    expect(switchPlayer(PLAYER_X)).toBe(PLAYER_O);
  });

  it('switches O to X', () => {
    expect(switchPlayer(PLAYER_O)).toBe(PLAYER_X);
  });
});

describe('isGameOver', () => {
  it('returns false on empty board', () => {
    expect(isGameOver(createBoard())).toBe(false);
  });

  it('returns true when there is a winner', () => {
    const board = [PLAYER_X, PLAYER_X, PLAYER_X,
                   EMPTY,    PLAYER_O, PLAYER_O,
                   EMPTY,    EMPTY,    EMPTY];
    expect(isGameOver(board)).toBe(true);
  });

  it('returns true on a draw', () => {
    const board = [PLAYER_X, PLAYER_O, PLAYER_X,
                   PLAYER_X, PLAYER_O, PLAYER_O,
                   PLAYER_O, PLAYER_X, PLAYER_X];
    expect(isGameOver(board)).toBe(true);
  });

  it('returns false mid-game', () => {
    const board = [PLAYER_X, EMPTY,    EMPTY,
                   EMPTY,    PLAYER_O, EMPTY,
                   EMPTY,    EMPTY,    EMPTY];
    expect(isGameOver(board)).toBe(false);
  });
});

describe('getWinLines', () => {
  it('returns 8 win lines', () => {
    expect(getWinLines()).toHaveLength(8);
  });

  it('each line has 3 indices', () => {
    for (const line of getWinLines()) {
      expect(line).toHaveLength(3);
    }
  });
});
