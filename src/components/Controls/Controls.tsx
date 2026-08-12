import React from 'react'
import { Undo, Redo, Lightbulb, CheckCircle2, RotateCw, Sparkles } from 'lucide-react'
import { useGameStore } from '@/store/gameStore.ts'

export const Controls: React.FC = () => {
  const { historyIndex, history, undo, redo, revealCell, revealWord, checkGrid } = useGameStore()

  const canUndo = historyIndex >= 0
  const canRedo = historyIndex < history.length - 1

  return (
    <div className="controls-toolbar" role="toolbar">
      <button
        className="control-btn"
        onClick={undo}
        disabled={!canUndo}
        title="Undo move (Ctrl+Z)"
      >
        <Undo size={18} />
        <span>Undo</span>
      </button>

      <button
        className="control-btn"
        onClick={redo}
        disabled={!canRedo}
        title="Redo move (Ctrl+Y)"
      >
        <Redo size={18} />
        <span>Redo</span>
      </button>

      <button
        className="control-btn"
        onClick={revealCell}
        title="Reveal letter hint"
      >
        <Lightbulb size={18} />
        <span>Cell Hint</span>
      </button>

      <button
        className="control-btn"
        onClick={revealWord}
        title="Reveal complete word"
      >
        <Sparkles size={18} />
        <span>Word Hint</span>
      </button>

      <button
        className="control-btn"
        onClick={checkGrid}
        title="Check grid for errors"
      >
        <CheckCircle2 size={18} />
        <span>Check</span>
      </button>
    </div>
  )
}
