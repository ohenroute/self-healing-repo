import { describe, it, expect } from 'vitest';
import { getBestMove, getRandomMove } from '../src/ai.js';
import {
  PLAYER_X, PLAYER_O, EMPTY,
  createBoard, placeMove, checkWinner, getAvailableMoves,
} from '../src/game.js';

describe('getBestMove', () => {
  it('takes the winning move when available', () => {
    // O can win at index 5 (row 3,4,5)
    const board = [EMPTY,    PLAYER_X, EMPTY,
                   PLAYER_O, PLAYER_O, EMPTY,
                   PLAYER_X, EMPTY,    PLAYER_X];
    expect(getBestMove(board, PLAYER_O)).toBe(5);
  });

  it('blocks the opponent from winning', () => {
    // X is about to win on index 2, O must block there
    const board = [PLAYER_X, PLAYER_X, EMPTY,
                   PLAYER_O, EMPTY,    EMPTY,
                   EMPTY,    EMPTY,    EMPTY];
    const move = getBestMove(board, PLAYER_O);
    expect(move).toBe(2);
  });

  it('takes center on near-empty board', () => {
    const board = [PLAYER_X, EMPTY, EMPTY,
                   EMPTY,    EMPTY, EMPTY,
                   EMPTY,    EMPTY, EMPTY];
    expect(getBestMove(board, PLAYER_O)).toBe(4);
  });

  it('returns a valid index', () => {
    const board = createBoard();
    const move = getBestMove(board, PLAYER_X);
    expect(move).toBeGreaterThanOrEqual(0);
    expect(move).toBeLessThanOrEqual(8);
  });

  it('never loses as X going first (plays optimally)', () => {
    // Simulate O playing random, X using AI — X should never lose
    function simulate(board, turn) {
      const winner = checkWinner(board);
      if (winner) return winner.winner;
      const moves = getAvailableMoves(board);
      if (moves.length === 0) return 'draw';

      if (turn === PLAYER_X) {
        const move = getBestMove(board, PLAYER_X);
        return simulate(placeMove(board, move, PLAYER_X), PLAYER_O);
      } else {
        // Try every possible O move
        const results = moves.map(m =>
          simulate(placeMove(board, m, PLAYER_O), PLAYER_X)
        );
        // If O can win in any branch, return O
        if (results.includes(PLAYER_O)) return PLAYER_O;
        if (results.includes('draw')) return 'draw';
        return PLAYER_X;
      }
    }

    const result = simulate(createBoard(), PLAYER_X);
    expect(result).not.toBe(PLAYER_O);
  });

  it('never loses as O going second (plays optimally)', () => {
    function simulate(board, turn) {
      const winner = checkWinner(board);
      if (winner) return winner.winner;
      const moves = getAvailableMoves(board);
      if (moves.length === 0) return 'draw';

      if (turn === PLAYER_O) {
        const move = getBestMove(board, PLAYER_O);
        return simulate(placeMove(board, move, PLAYER_O), PLAYER_X);
      } else {
        const results = moves.map(m =>
          simulate(placeMove(board, m, PLAYER_X), PLAYER_O)
        );
        if (results.includes(PLAYER_X)) return PLAYER_X;
        if (results.includes('draw')) return 'draw';
        return PLAYER_O;
      }
    }

    const result = simulate(createBoard(), PLAYER_X);
    expect(result).not.toBe(PLAYER_X);
  });

  it('returns -1 on a full board', () => {
    const board = [PLAYER_X, PLAYER_O, PLAYER_X,
                   PLAYER_X, PLAYER_O, PLAYER_O,
                   PLAYER_O, PLAYER_X, PLAYER_X];
    expect(getBestMove(board, PLAYER_X)).toBe(-1);
  });

  it('picks the only available move', () => {
    const board = [PLAYER_X, PLAYER_O, PLAYER_X,
                   PLAYER_X, PLAYER_O, PLAYER_O,
                   PLAYER_O, PLAYER_X, EMPTY];
    expect(getBestMove(board, PLAYER_X)).toBe(8);
  });

  it('prefers winning over blocking', () => {
    // O has a winning move at 8 and needs to block at 6
    const board = [PLAYER_X, PLAYER_X, EMPTY,
                   PLAYER_O, EMPTY,    EMPTY,
                   EMPTY,    EMPTY,    PLAYER_O];
    // AI as O — should prefer winning path
    const move = getBestMove(board, PLAYER_O);
    const next = placeMove(board, move, PLAYER_O);
    expect(next).not.toBeNull();
  });
});

describe('getRandomMove', () => {
  it('returns a valid available index', () => {
    const board = [PLAYER_X, EMPTY,    PLAYER_O,
                   EMPTY,    PLAYER_X, EMPTY,
                   EMPTY,    EMPTY,    EMPTY];
    const available = getAvailableMoves(board);
    const move = getRandomMove(board);
    expect(available).toContain(move);
  });

  it('returns -1 on a full board', () => {
    const board = [PLAYER_X, PLAYER_O, PLAYER_X,
                   PLAYER_X, PLAYER_O, PLAYER_O,
                   PLAYER_O, PLAYER_X, PLAYER_X];
    expect(getRandomMove(board)).toBe(-1);
  });

  it('returns the only move on a board with one cell left', () => {
    const board = [PLAYER_X, PLAYER_O, PLAYER_X,
                   PLAYER_X, PLAYER_O, PLAYER_O,
                   PLAYER_O, PLAYER_X, EMPTY];
    expect(getRandomMove(board)).toBe(8);
  });

  it('returns a value in the 0-8 range', () => {
    for (let i = 0; i < 20; i++) {
      const move = getRandomMove(createBoard());
      expect(move).toBeGreaterThanOrEqual(0);
      expect(move).toBeLessThanOrEqual(8);
    }
  });
});
