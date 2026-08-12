import React from 'react'
import { Play, Calendar, HelpCircle, Flame } from 'lucide-react'
import { useGameStore } from '@/store/gameStore.ts'
import { useStatsStore } from '@/store/statsStore.ts'

interface MenuProps {
  onShowOnboarding: () => void
}

export const Menu: React.FC<MenuProps> = ({ onShowOnboarding }) => {
  const { startNewGame, startDailyChallenge, puzzle, phase, resume } = useGameStore()
  const { dailyStreak } = useStatsStore()

  return (
    <div className="menu-container">
      <h1 className="menu-title">Master the Grid</h1>
      <p className="menu-subtitle">
        Curated word puzzles designed for clarity, elegance, and mental sharpness.
      </p>

      {/* Daily Challenge Hero Card */}
      <div className="daily-card">
        <div className="daily-card-badge">Daily Puzzle</div>
        <div style={{ textAlign: 'left' }}>
          <h2 style={{ fontFamily: 'Lora, serif', fontSize: '1.4rem', fontWeight: 500 }}>Today's Crossword Challenge</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>Freshly seeded puzzle for all solvers worldwide.</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent)', fontWeight: 700 }}>
            <Flame size={20} />
            <span>{dailyStreak} Day Streak</span>
          </div>

          <button className="btn-primary" onClick={startDailyChallenge}>
            <Calendar size={18} />
            <span>Play Daily Challenge</span>
          </button>
        </div>
      </div>

      {/* Resume Unfinished Game Banner if available */}
      {phase === 'playing' || phase === 'paused' ? (
        <div
          style={{
            width: '100%',
            background: 'var(--accent-glow)',
            border: '1px solid var(--accent)',
            borderRadius: '16px',
            padding: '16px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
            Unfinished Game in Progress ({puzzle?.title})
          </span>
          <button className="btn-primary" onClick={resume}>
            <Play size={16} />
            <span>Resume Game</span>
          </button>
        </div>
      ) : null}

      {/* Difficulty Selection Grid */}
      <div style={{ width: '100%', marginTop: '12px' }}>
        <h3 style={{ fontFamily: 'Lora, serif', fontSize: '1.2rem', marginBottom: '16px', color: 'var(--text-primary)' }}>
          Choose Puzzle Size
        </h3>

        <div className="difficulty-grid">
          <div className="diff-card" onClick={() => startNewGame('mini')}>
            <span className="diff-title" style={{ color: 'var(--diff-easy)' }}>
              Mini (5×5)
            </span>
            <span className="diff-desc">Quick 2-minute bite</span>
            <button className="btn-secondary" style={{ marginTop: '8px', width: '100%' }}>
              Start Mini
            </button>
          </div>

          <div className="diff-card" onClick={() => startNewGame('easy')}>
            <span className="diff-title" style={{ color: 'var(--diff-medium)' }}>
              Easy (7×7)
            </span>
            <span className="diff-desc">Relaxed grid solution</span>
            <button className="btn-secondary" style={{ marginTop: '8px', width: '100%' }}>
              Start Easy
            </button>
          </div>

          <div className="diff-card" onClick={() => startNewGame('medium')}>
            <span className="diff-title" style={{ color: 'var(--diff-hard)' }}>
              Medium (9×9)
            </span>
            <span className="diff-desc">Standard newspaper size</span>
            <button className="btn-secondary" style={{ marginTop: '8px', width: '100%' }}>
              Start Medium
            </button>
          </div>

          <div className="diff-card" onClick={() => startNewGame('hard')}>
            <span className="diff-title" style={{ color: 'var(--diff-expert)' }}>
              Hard (11×11)
            </span>
            <span className="diff-desc">Master level challenge</span>
            <button className="btn-secondary" style={{ marginTop: '8px', width: '100%' }}>
              Start Hard
            </button>
          </div>
        </div>
      </div>

      <button className="btn-secondary" onClick={onShowOnboarding} style={{ marginTop: '16px' }}>
        <HelpCircle size={18} />
        <span>How to Play Crossword</span>
      </button>
    </div>
  )
}
