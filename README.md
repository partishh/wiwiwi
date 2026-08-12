# Crossword Master

> Industrial-grade, fully playable Crossword web application built with React 19 + TypeScript + Vite.

Replicates the identical architectural rigor, theme engine, custom CSS design system, and audio feedback as **Sudoku Master**.

## Quick Start

```bash
npm install
npm run dev      # Development server at http://localhost:5173
npm run test     # Run test suite
npm run build    # Production build
```

## Architecture

```
src/
├── engine/              # Pure TS — zero UI dependencies
│   ├── types.ts         # Shared type definitions (CrosswordCell, Clue, Puzzle)
│   ├── solver.ts        # Word validation, hint calculation, completion detection
│   ├── puzzles.ts       # Hand-crafted & template puzzle generator
│   ├── daily.ts         # Date-seeded daily challenge generator (Mulberry32)
│   └── __tests__/       # Unit tests (Vitest)
│
├── store/
│   ├── gameStore.ts     # Zustand: player board, selected cell, direction, undo/redo
│   ├── settingsStore.ts # Zustand: 9 visual themes, typography, audio options
│   └── statsStore.ts    # Zustand + IndexedDB: game history & 10 achievement badges
│
├── components/
│   ├── Board/           # Crossword Grid & Cell components
│   ├── Clues/           # Across & Down Clues Panel with auto-scroll & tabs
│   ├── Controls/        # Undo, Redo, Hint, Reveal Word, Check Grid
│   ├── VirtualKeyboard/ # QWERTY Touch keyboard with direction switcher
│   ├── Header/          # Logo, timer pill, icon buttons
│   ├── Game/            # GameScreen orchestrator & active clue banner
│   ├── Menu/            # Home screen & puzzle size selection
│   └── Modals/          # Settings, Stats, Win, GameOver, Onboarding
│
├── hooks/
│   ├── useKeyboard.ts   # Keyboard shortcuts (A-Z, Space, Backspace, Arrows)
│   └── useTimer.ts      # 1-second tick & time formatter
│
├── themes/
│   ├── midnight.css     # Default dark theme
│   ├── coffee.css       # Espresso/cream theme
│   ├── library.css      # Mahogany & parchment theme
│   ├── forest.css       # Deep moss green theme
│   ├── clay.css         # Terracotta theme
│   ├── autumn.css       # Burnt orange theme
│   ├── sakura.css       # Cherry blossom theme
│   ├── ocean.css        # Navy & seafoam theme
│   └── lavender.css     # Twilight purple theme
│
└── utils/
    ├── sounds.ts        # Web Audio API procedural sound engine
    └── indexedDB.ts     # IndexedDB persistence utilities
```

## Features

| Feature | Status |
|---|---|
| Multi-size puzzle grid (5x5, 7x7, 9x9, 11x11) | ✅ |
| Daily challenge (seeded by UTC date) | ✅ |
| Interactive cell selection & direction indicator | ✅ |
| Active Clue Header Banner | ✅ |
| Split Across / Down Clues list with auto-scroll | ✅ |
| Keyboard navigation (A-Z, Space, Arrows, Backspace) | ✅ |
| QWERTY virtual touch keyboard | ✅ |
| Undo / Redo (linear history stack) | ✅ |
| Cell Reveal & Word Reveal hints | ✅ |
| Grid Conflict Checking | ✅ |
| Timer & Pause/Resume | ✅ |
| Win detection + canvas-confetti celebration | ✅ |
| Auto-save (localStorage) | ✅ |
| 9 Visual Themes | ✅ |
| Procedural Sound Effects (Web Audio API) | ✅ |
| IndexedDB Stats & 10 Badges Achievement system | ✅ |

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run test` | Run unit tests |
| `npm run format` | Format source with Prettier |
