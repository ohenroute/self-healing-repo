# Tic-Tac-Toe

A sleek, browser-based Tic-Tac-Toe game with an unbeatable AI opponent. Built with vanilla JavaScript — no frameworks, no fuss.

![Game Preview](https://img.shields.io/badge/status-ready%20to%20play-e94560?style=for-the-badge)

## Features

- **Unbeatable AI** — The computer opponent uses the **minimax algorithm** to play optimally. You can tie, but you can't win.
- **Beautiful dark UI** — A polished, responsive interface with smooth hover effects and a pulsing win animation.
- **Scoreboard** — Tracks wins for X, O, and draws across multiple rounds.
- **Instant restart** — Hit "New Game" to jump right back in.
- **Zero dependencies at runtime** — Pure HTML, CSS, and ES modules served statically.

## Quick Start

```bash
# Clone the repo
git clone <your-repo-url>
cd tik-tak-toe

# Install dev dependencies
make install
# or: npm install

# Start the local server
make start
# or: npm start
```

Then open **http://localhost:3000** in your browser and enjoy!

## How to Play

1. You are **X** and always go first.
2. Click any empty cell to place your mark.
3. The AI (**O**) responds after a brief pause.
4. First to get three in a row (horizontal, vertical, or diagonal) wins!
5. If all nine cells are filled with no winner, it's a draw.

## Project Structure

```
tik-tak-toe/
├── index.html          # Entry point — markup, styles, and layout
├── src/
│   ├── app.js          # Wires everything together (game loop, DOM events)
│   ├── game.js         # Core game logic (board, moves, win detection)
│   ├── ai.js           # Minimax AI + random-move helper
│   └── ui.js           # DOM rendering and scoreboard updates
├── test/
│   ├── game.test.js    # Unit tests for game logic
│   ├── ai.test.js      # Unit tests for AI behavior
│   └── ui.test.js      # Unit tests for UI rendering
├── Makefile            # Handy shortcuts for common tasks
├── package.json        # Project metadata and scripts
└── eslint.config.js    # Linting configuration
```

## Available Commands

| Command | Description |
|---|---|
| `make install` | Install dependencies |
| `make start` | Start a local dev server on port 3000 |
| `make test` | Run the test suite once |
| `make test-watch` | Run tests in watch mode |
| `make lint` | Lint `src/` and `test/` with ESLint |
| `make clean` | Remove `node_modules/` |

You can also use `npm run <script>` directly (`npm test`, `npm start`, `npm run lint`).

## Tech Stack

| Layer | Tool |
|---|---|
| Language | Vanilla JavaScript (ES modules) |
| Styling | Inline CSS in `index.html` |
| Testing | [Vitest](https://vitest.dev/) + jsdom |
| Linting | [ESLint 9](https://eslint.org/) (flat config) |
| Dev Server | [serve](https://github.com/vercel/serve) |

## How the AI Works

The AI uses the **minimax** algorithm to evaluate every possible future game state and choose the move that maximizes its chance of winning (or forces a draw). Because Tic-Tac-Toe has a small game tree, minimax can search exhaustively without any pruning — making the AI truly optimal.

A `getRandomMove` helper is also available in `src/ai.js` if you'd like to add difficulty levels in the future.

## Running Tests

```bash
make test
```

Tests cover:

- **Game logic** — board creation, move placement, win detection, draw detection
- **AI** — correct move selection, optimal play verification
- **UI** — DOM rendering and scoreboard updates (via jsdom)

## License

MIT — do whatever you want with it. Have fun!
