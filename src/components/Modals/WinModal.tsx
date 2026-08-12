import React, { useEffect } from 'react'
import confetti from 'canvas-confetti'
import { Trophy, Home, Play } from 'lucide-react'
import { useGameStore } from '@/store/gameStore.ts'
import { formatTime } from '@/hooks/useTimer.ts'
import type { Achievement } from '@/store/statsStore.ts'

interface WinModalProps {
  newAchievements: Achievement[]
  onNewGame: () => void
  onMenu: () => void
}

export const WinModal: React.FC<WinModalProps> = ({ newAchievements, onNewGame, onMenu }) => {
  const { elapsedSeconds, moveCount, hintCount } = useGameStore()

  useEffect(() => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    })
  }, [])

  return (
    <div className="modal-overlay">
      <div className="modal-card" style={{ textAlign: 'center', alignItems: 'center' }}>
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'var(--accent-glow)',
            color: 'var(--accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Trophy size={36} />
        </div>

        <h2 style={{ fontFamily: 'Lora, serif', fontSize: '2rem', marginTop: '8px' }}>Puzzle Solved!</h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '-12px' }}>
          Congratulations! You completed the grid solution.
        </p>

        <div
          style={{
            width: '100%',
            background: 'var(--bg-tertiary)',
            borderRadius: '16px',
            padding: '20px',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '12px',
            margin: '12px 0',
          }}
        >
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Solve Time</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>{formatTime(elapsedSeconds)}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Moves</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>{moveCount}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Hints Used</div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800 }}>{hintCount}</div>
          </div>
        </div>

        {newAchievements.length > 0 ? (
          <div style={{ width: '100%', marginBottom: '12px' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--accent)', marginBottom: '8px' }}>
              ✨ New Achievements Unlocked!
            </h4>
            {newAchievements.map((ach) => (
              <div
                key={ach.id}
                style={{
                  background: 'var(--accent-glow)',
                  border: '1px solid var(--accent)',
                  padding: '10px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '6px',
                }}
              >
                <span>{ach.icon}</span>
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{ach.title}</span>
              </div>
            ))}
          </div>
        ) : null}

        <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
          <button className="btn-secondary" style={{ flex: 1 }} onClick={onMenu}>
            <Home size={18} />
            <span>Main Menu</span>
          </button>
          <button className="btn-primary" style={{ flex: 1 }} onClick={onNewGame}>
            <Play size={18} />
            <span>Next Puzzle</span>
          </button>
        </div>
      </div>
    </div>
  )
}
