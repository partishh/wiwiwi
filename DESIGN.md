# DESIGN.md — Crossword Master Technical Specification

## 1. Grid & Clue Data Model

The crossword board is modeled as a 2D matrix of `CrosswordCell` objects:

```ts
export interface CrosswordCell {
  row: number
  col: number
  isBlack: boolean
  solution: string       // Single uppercase letter or empty string for black tile
  number?: number        // Grid clue number in top-left corner
  acrossClueId?: string  // Associated Across clue ID
  downClueId?: string    // Associated Down clue ID
}
```

- **Black Tiles (`isBlack === true`)**: Blocked cells rendered in `--cell-bg-black`. Cannot be focused or edited.
- **Clue Links**: Each letter cell contains references to its parent Across and Down clue IDs, enabling instant word-path highlighting across both axes.

## 2. Navigation & Direction Logic

- **Direction state**: `'across'` | `'down'`.
- **Space key**: Toggles direction.
- **Clicking selected cell**: Toggles direction.
- **Arrow keys**:
  - `ArrowLeft` / `ArrowRight`: Navigate horizontally skipping black tiles.
  - `ArrowUp` / `ArrowDown`: Navigate vertically skipping black tiles.
- **Auto-Advance**: Typing a letter automatically advances the cursor to the next valid cell along the active direction vector.

## 3. Hint & Validation System

1. **Cell Hint**: Evaluates currently selected cell. If empty or wrong, reveals the correct solution letter. Otherwise finds the first unfulfilled cell in row-major order.
2. **Word Hint**: Reveals the complete answer string for the currently focused Across or Down word.
3. **Grid Check**: Scans all player-entered letters against `cell.solution` and highlights conflicts with `--cell-bg-conflict` and sound feedback.

## 4. Visual Design & Theme System

Utilizes the exact CSS custom property architecture from **Sudoku Master**:

```css
[data-theme='midnight'] {
  --bg-primary: #1C1E24;
  --bg-secondary: #252830;
  --cell-bg-black: #121418;
  --accent: #81A1C1;
  /* ... */
}
```

The theme attribute is set dynamically on root:
```ts
document.documentElement.setAttribute('data-theme', theme)
```
Zero reload required.
