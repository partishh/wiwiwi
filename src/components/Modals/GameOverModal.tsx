import React from 'react'
import { AlertTriangle, RotateCw, Home } from 'lucide-react'

interface GameOverModalProps {
  onRetry: () => void
  onMenu: () => void
}

export const GameOverModal: React.FC<GameOverModalProps> = ({ onRetry, onMenu }) => {
  return (
    <div className="modal-overlay">
      <div className="modal-card" style={{ textAlign: 'center', alignItems: 'center' }}>
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'rgba(239, 68, 68, 0.15)',
            color: '#EF4444',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AlertTriangle size={36} />
        </div>

        <h2 style={{ fontFamily: 'Lora, serif', fontSize: '1.8rem', marginTop: '12px' }}>Game Over</h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '-8px' }}>
          You reached the maximum mistake limit or ran out of time.
        </p>

        <div style={{ display: 'flex', gap: '12px', width: '100%', marginTop: '16px' }}>
          <button className="btn-secondary" style={{ flex: 1 }} onClick={onMenu}>
            <Home size={18} />
            <span>Main Menu</span>
          </button>
          <button className="btn-primary" style={{ flex: 1 }} onClick={onRetry}>
            <RotateCw size={18} />
            <span>Try Again</span>
          </button>
        </div>
      </div>
    </div>
  )
}
