import React from 'react'
import { X, Trophy, Flame, Clock } from 'lucide-react'
import { useStatsStore } from '@/store/statsStore.ts'
import { formatTime } from '@/hooks/useTimer.ts'

interface StatsModalProps {
  onClose: () => void
}

export const StatsModal: React.FC<StatsModalProps> = ({ onClose }) => {
  const { records, achievements, dailyStreak } = useStatsStore()

  const totalPlayed = records.length
  const bestTime =
    records.length > 0
      ? Math.min(...records.map((r) => r.elapsedSeconds))
      : 0

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Statistics & Badges</h2>
          <button className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Quick Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
          <div className="diff-card" style={{ padding: '16px 10px' }}>
            <Trophy size={20} style={{ color: 'var(--accent)' }} />
            <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>{totalPlayed}</span>
            <span className="diff-desc">Puzzles Solved</span>
          </div>

          <div className="diff-card" style={{ padding: '16px 10px' }}>
            <Flame size={20} style={{ color: 'var(--diff-medium)' }} />
            <span style={{ fontSize: '1.4rem', fontWeight: 800 }}>{dailyStreak}</span>
            <span className="diff-desc">Daily Streak</span>
          </div>

          <div className="diff-card" style={{ padding: '16px 10px' }}>
            <Clock size={20} style={{ color: 'var(--diff-easy)' }} />
            <span style={{ fontSize: '1.2rem', fontWeight: 800 }}>
              {bestTime > 0 ? formatTime(bestTime) : '--:--'}
            </span>
            <span className="diff-desc">Best Time</span>
          </div>
        </div>

        {/* Achievements Grid */}
        <div>
          <h3 style={{ fontFamily: 'Lora, serif', fontSize: '1.2rem', marginBottom: '14px' }}>
            Achievements ({achievements.filter((a) => a.unlockedAt !== null).length}/{achievements.length})
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {achievements.map((ach) => {
              const isUnlocked = ach.unlockedAt !== null
              return (
                <div
                  key={ach.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    padding: '12px 16px',
                    borderRadius: '14px',
                    background: 'var(--bg-tertiary)',
                    opacity: isUnlocked ? 1 : 0.45,
                    border: isUnlocked ? '1px solid var(--accent)' : '1px solid transparent',
                  }}
                >
                  <span style={{ fontSize: '1.6rem' }}>{ach.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{ach.title}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {ach.description}
                    </div>
                  </div>
                  {isUnlocked ? (
                    <span style={{ color: 'var(--diff-easy)', fontSize: '0.8rem', fontWeight: 700 }}>
                      UNLOCKED
                    </span>
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
