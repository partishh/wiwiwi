/**
 * @fileoverview Keyboard interaction hook for Crossword Master.
 * Handles A-Z entry, backspace, arrow navigation, space, tab, and undo/redo shortcuts.
 */

import { useEffect } from 'react'
import { useGameStore } from '@/store/gameStore.ts'

export function useKeyboard() {
  const {
    phase,
    puzzle,
    selectedRow,
    selectedCol,
    direction,
    enterLetter,
    eraseCell,
    toggleDirection,
    undo,
    redo,
    selectCell,
  } = useGameStore()

  useEffect(() => {
    if (phase !== 'playing' || !puzzle || selectedRow === null || selectedCol === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore when typing inside input/textarea elements
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA'
      ) {
        return
      }

      // Undo / Redo (Ctrl+Z / Cmd+Z / Ctrl+Y / Cmd+Shift+Z)
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault()
        if (e.shiftKey) {
          redo()
        } else {
          undo()
        }
        return
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault()
        redo()
        return
      }

      // Space key: Toggle direction
      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault()
        toggleDirection()
        return
      }

      // Backspace / Delete
      if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault()
        eraseCell()
        return
      }

      // Arrow Key Navigation
      if (e.key === 'ArrowUp') {
        e.preventDefault()
        let r = selectedRow - 1
        while (r >= 0 && puzzle.grid[r][selectedCol].isBlack) r--
        if (r >= 0) selectCell(r, selectedCol)
        return
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        let r = selectedRow + 1
        while (r < puzzle.rows && puzzle.grid[r][selectedCol].isBlack) r++
        if (r < puzzle.rows) selectCell(r, selectedCol)
        return
      }
      if (e.key === 'ArrowLeft') {
        e.preventDefault()
        let c = selectedCol - 1
        while (c >= 0 && puzzle.grid[selectedRow][c].isBlack) c--
        if (c >= 0) selectCell(selectedRow, c)
        return
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        let c = selectedCol + 1
        while (c < puzzle.cols && puzzle.grid[selectedRow][c].isBlack) c++
        if (c < puzzle.cols) selectCell(selectedRow, c)
        return
      }

      // Letter input (A-Z)
      if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault()
        enterLetter(e.key.toUpperCase(), true)
        return
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    phase,
    puzzle,
    selectedRow,
    selectedCol,
    direction,
    enterLetter,
    eraseCell,
    toggleDirection,
    undo,
    redo,
    selectCell,
  ])
}
