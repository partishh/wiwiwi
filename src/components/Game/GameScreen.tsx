import React, { useEffect } from 'react'
import { useGameStore } from '@/store/gameStore.ts'
import { useStatsStore, type Achievement } from '@/store/statsStore.ts'
import { Board } from '../Board/Board.tsx'
import { CluesPanel } from '../Clues/CluesPanel.tsx'
import { Controls } from '../Controls/Controls.tsx'
import { VirtualKeyboard } from '../VirtualKeyboard/VirtualKeyboard.tsx'
import { useKeyboard } from '@/hooks/useKeyboard.ts'
import { useTimer } from '@/hooks/useTimer.ts'

interface GameScreenProps {
  onWin: (achievements: Achievement[]) => void
}

export const GameScreen: React.FC<GameScreenProps> = ({ onWin }) => {
  const { puzzle, selectedRow, selectedCol, direction, phase, difficulty, elapsedSeconds, moveCount, hintCount, isDaily } = useGameStore()
  const { recordWin } = useStatsStore()

  // Activate custom hooks
  useKeyboard()
  useTimer()

  // Trigger victory achievement check on phase === 'won'
  useEffect(() => {
    if (phase === 'won') {
      recordWin({
        puzzleId: puzzle?.id ?? 'custom',
        difficulty,
        elapsedSeconds,
        moveCount,
        hintCount,
        isDaily,
      }).then((newlyUnlocked) => {
        onWin(newlyUnlocked)
      })
    }
  }, [phase, recordWin, puzzle, difficulty, elapsedSeconds, moveCount, hintCount, isDaily, onWin])

  if (!puzzle) return null

  // Active Clue text banner above grid
  let activeClueNumber = ''
  let activeClueText = 'Select a cell to view clue'

  if (selectedRow !== null && selectedCol !== null) {
    const activeCell = puzzle.grid[selectedRow]?.[selectedCol]
    if (activeCell) {
      const clueId = direction === 'across' ? activeCell.acrossClueId : activeCell.downClueId
      const clueList = direction === 'across' ? puzzle.clues.across : puzzle.clues.down
      const clue = clueList.find((c) => c.id === clueId)
      if (clue) {
        activeClueNumber = `${clue.number} ${direction.toUpperCase()}`
        activeClueText = clue.clue
      }
    }
  }

  return (
    <div className="game-screen">
      {/* Active Clue Header Banner */}
      <div className="active-clue-bar">
        {activeClueNumber ? <span className="active-clue-badge">{activeClueNumber}</span> : null}
        <span className="active-clue-text">{activeClueText}</span>
      </div>

      <div className="game-main-layout">
        <div className="grid-container-wrapper">
          <Board />
          <Controls />
          <VirtualKeyboard />
        </div>

        <CluesPanel />
      </div>
    </div>
  )
}
