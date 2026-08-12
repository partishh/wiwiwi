import React from 'react'
import { X, Keyboard, MousePointer, Sparkles, CheckCircle2 } from 'lucide-react'

interface OnboardingModalProps {
  onClose: () => void
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onClose }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Welcome to Crossword Master</h2>
          <button className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <div style={{ background: 'var(--accent-glow)', padding: '10px', borderRadius: '12px', color: 'var(--accent)' }}>
              <Keyboard size={24} />
            </div>
            <div>
              <h4 style={{ fontWeight: 700, fontSize: '1rem' }}>Keyboard Shortcuts</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Type letters <kbd style={{ background: 'var(--bg-tertiary)', padding: '2px 6px', borderRadius: '4px' }}>A-Z</kbd> to enter text.
                Use <kbd style={{ background: 'var(--bg-tertiary)', padding: '2px 6px', borderRadius: '4px' }}>Space</kbd> to switch between Across & Down directions.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <div style={{ background: 'var(--accent-glow)', padding: '10px', borderRadius: '12px', color: 'var(--accent)' }}>
              <MousePointer size={24} />
            </div>
            <div>
              <h4 style={{ fontWeight: 700, fontSize: '1rem' }}>Grid & Clue Navigation</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Click any cell or clue in the side panel to jump directly to it. Clicking an active cell toggles direction.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <div style={{ background: 'var(--accent-glow)', padding: '10px', borderRadius: '12px', color: 'var(--accent)' }}>
              <Sparkles size={24} />
            </div>
            <div>
              <h4 style={{ fontWeight: 700, fontSize: '1rem' }}>Smart Hints & Checking</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                Need help? Use <span style={{ color: 'var(--accent)', fontWeight: 600 }}>Cell Hint</span> or <span style={{ color: 'var(--accent)', fontWeight: 600 }}>Word Hint</span> to reveal answers, or <span style={{ color: 'var(--accent)', fontWeight: 600 }}>Check</span> to highlight mistakes.
              </p>
            </div>
          </div>
        </div>

        <button className="btn-primary" onClick={onClose} style={{ width: '100%', marginTop: '12px' }}>
          <CheckCircle2 size={18} />
          <span>Got it! Start Playing</span>
        </button>
      </div>
    </div>
  )
}
