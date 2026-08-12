import React from 'react'
import { Trophy, Settings, Home, Pause, Play } from 'lucide-react'
import { useGameStore } from '@/store/gameStore.ts'
import { formatTime } from '@/hooks/useTimer.ts'

interface HeaderProps {
  onOpenSettings: () => void
  onOpenStats: () => void
  onHome: () => void
}

export const Header: React.FC<HeaderProps> = ({ onOpenSettings, onOpenStats, onHome }) => {
  const { phase, elapsedSeconds, pause, resume } = useGameStore()

  return (
    <header className="header" role="banner">
      <div className="header-inner">
        <div className="header-logo" onClick={onHome} style={{ cursor: 'pointer' }}>
          <span>CROSSWORD</span> MASTER
        </div>

        <div className="header-actions">
          {phase === 'playing' || phase === 'paused' ? (
            <>
              <div className="timer-pill">
                <span>⏱️</span>
                <span>{formatTime(elapsedSeconds)}</span>
              </div>
              <button
                className="icon-btn"
                onClick={phase === 'playing' ? pause : resume}
                aria-label={phase === 'playing' ? 'Pause Game' : 'Resume Game'}
                title={phase === 'playing' ? 'Pause' : 'Resume'}
              >
                {phase === 'playing' ? <Pause size={20} /> : <Play size={20} />}
              </button>
            </>
          ) : null}

          <button
            className="icon-btn"
            onClick={onOpenStats}
            aria-label="View Statistics & Achievements"
            title="Stats"
          >
            <Trophy size={20} />
          </button>
          <button
            className="icon-btn"
            onClick={onOpenSettings}
            aria-label="Settings"
            title="Settings"
          >
            <Settings size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}
