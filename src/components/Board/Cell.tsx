import React from 'react'
import type { CrosswordCell, Direction } from '@/engine/types.ts'

interface CellProps {
  cell: CrosswordCell
  value: string
  isSelected: boolean
  isInSelectedWord: boolean
  isConflict: boolean
  direction: Direction
  onClick: () => void
}

export const Cell: React.FC<CellProps> = ({
  cell,
  value,
  isSelected,
  isInSelectedWord,
  isConflict,
  direction,
  onClick,
}) => {
  if (cell.isBlack) {
    return <div className="crossword-cell black-tile" aria-hidden="true" />
  }

  const isCorrect = value !== '' && value.toUpperCase() === cell.solution.toUpperCase() && !isConflict

  let classNames = 'crossword-cell'
  if (isSelected) classNames += ' cell-selected'
  else if (isInSelectedWord) classNames += ' cell-word'
  if (isConflict) classNames += ' cell-conflict'

  return (
    <div
      className={classNames}
      onClick={onClick}
      role="gridcell"
      aria-selected={isSelected}
      tabIndex={isSelected ? 0 : -1}
    >
      {cell.number ? <span className="cell-number-label">{cell.number}</span> : null}
      <span className="cell-value">{value}</span>
      {isSelected ? (
        <span className="cell-direction-arrow">{direction === 'across' ? '►' : '▼'}</span>
      ) : null}
    </div>
  )
}
