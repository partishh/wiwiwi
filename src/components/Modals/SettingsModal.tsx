import React from 'react'
import { X, Volume2, VolumeX, Smartphone } from 'lucide-react'
import { useSettingsStore, type Theme, type FontStyle } from '@/store/settingsStore.ts'

interface SettingsModalProps {
  onClose: () => void
}

const THEME_SWATCHES: { id: Theme; label: string; color: string }[] = [
  { id: 'midnight', label: 'Midnight', color: '#81A1C1' },
  { id: 'coffee', label: 'Coffee', color: '#D4A373' },
  { id: 'library', label: 'Library', color: '#B85C38' },
  { id: 'forest', label: 'Forest', color: '#52B788' },
  { id: 'clay', label: 'Clay', color: '#E07A5F' },
  { id: 'autumn', label: 'Autumn', color: '#D96B27' },
  { id: 'sakura', label: 'Sakura', color: '#E5989B' },
  { id: 'ocean', label: 'Ocean', color: '#38BDF8' },
  { id: 'lavender', label: 'Lavender', color: '#A78BFA' },
]

export const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const {
    theme,
    fontStyle,
    soundEnabled,
    autoAdvance,
    setTheme,
    setFontStyle,
    toggleSound,
    toggleAutoAdvance,
  } = useSettingsStore()

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">Settings</h2>
          <button className="icon-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Theme Selection */}
        <div>
          <div className="setting-label" style={{ marginBottom: '12px' }}>
            Color Themes
          </div>
          <div className="swatch-grid">
            {THEME_SWATCHES.map((swatch) => (
              <div
                key={swatch.id}
                className={`swatch-item ${theme === swatch.id ? 'selected' : ''}`}
                onClick={() => setTheme(swatch.id)}
              >
                <div className="swatch-color" style={{ backgroundColor: swatch.color }} />
                <span>{swatch.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Font Style Selection */}
        <div>
          <div className="setting-label" style={{ marginBottom: '8px' }}>
            Font Typography
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              className={`btn-secondary ${fontStyle === 'classic' ? 'btn-primary' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setFontStyle('classic')}
            >
              Classic Serif
            </button>
            <button
              className={`btn-secondary ${fontStyle === 'modern' ? 'btn-primary' : ''}`}
              style={{ flex: 1 }}
              onClick={() => setFontStyle('modern')}
            >
              Modern Sans
            </button>
          </div>
        </div>

        {/* Toggles */}
        <div>
          <div className="setting-row">
            <div>
              <div className="setting-label">Sound Effects</div>
              <div className="setting-desc">Procedural Web Audio API sound effects</div>
            </div>
            <button className="icon-btn" onClick={toggleSound}>
              {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
            </button>
          </div>

          <div className="setting-row">
            <div>
              <div className="setting-label">Auto-Advance Cursor</div>
              <div className="setting-desc">Automatically jump to next cell upon typing letter</div>
            </div>
            <button
              className={`btn-secondary ${autoAdvance ? 'btn-primary' : ''}`}
              onClick={toggleAutoAdvance}
              style={{ padding: '6px 16px', fontSize: '0.85rem' }}
            >
              {autoAdvance ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
