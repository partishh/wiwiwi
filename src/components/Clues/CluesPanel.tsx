import React, { useRef, useEffect } from 'react'
import { useGameStore } from '@/store/gameStore.ts'
import type { Direction, Clue } from '@/engine/types.ts'
import { isClueCompleted } from '@/engine/solver.ts'

export const CluesPanel: React.FC = () => {
  const { puzzle, playerBoard, selectedRow, selectedCol, direction, setDirection, selectCell } = useGameStore()
  const activeClueRef = useRef<HTMLDivElement | null>(null)

  if (!puzzle) return null

  let activeClueId: string | undefined
  if (selectedRow !== null && selectedCol !== null) {
    const activeCell = puzzle.grid[selectedRow]?.[selectedCol]
    if (activeCell) {
      activeClueId = direction === 'across' ? activeCell.acrossClueId : activeCell.downClueId
    }
  }

  // Scroll active clue into view
  useEffect(() => {
    if (activeClueRef.current) {
      activeClueRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [activeClueId, direction])

  const clueList = direction === 'across' ? puzzle.clues.across : puzzle.clues.down

  const handleClueClick = (clue: Clue) => {
    setDirection(clue.direction)
    selectCell(clue.row, clue.col)
  }

  return (
    <div className="clues-panel">
      <div className="clues-tabs">
        <button
          className={`clue-tab-btn ${direction === 'across' ? 'active' : ''}`}
          onClick={() => setDirection('across')}
        >
          ACROSS ({puzzle.clues.across.length})
        </button>
        <button
          className={`clue-tab-btn ${direction === 'down' ? 'active' : ''}`}
          onClick={() => setDirection('down')}
        >
          DOWN ({puzzle.clues.down.length})
        </button>
      </div>

      <div className="clues-scroll-area">
        {clueList.map((clue) => {
          const isActive = clue.id === activeClueId
          const isCompleted = isClueCompleted(clue, playerBoard)

          let itemClass = 'clue-item'
          if (isActive) itemClass += ' active-clue'
          if (isCompleted) itemClass += ' completed-clue'

          return (
            <div
              key={clue.id}
              ref={isActive ? activeClueRef : null}
              className={itemClass}
              onClick={() => handleClueClick(clue)}
            >
              <span className="clue-num">{clue.number}.</span>
              <span className="clue-txt">{clue.clue}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
