import React from 'react'
import { Delete, RefreshCw } from 'lucide-react'
import { useGameStore } from '@/store/gameStore.ts'

const KEYBOARD_ROWS = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
]

export const VirtualKeyboard: React.FC = () => {
  const { enterLetter, eraseCell, toggleDirection, direction } = useGameStore()

  return (
    <div className="virtual-keyboard" role="group" aria-label="Virtual Keyboard">
      {KEYBOARD_ROWS.map((row, rIdx) => (
        <div key={rIdx} className="keyboard-row">
          {rIdx === 2 ? (
            <button
              className="key-btn action-key"
              onClick={toggleDirection}
              title="Toggle Across/Down"
            >
              {direction === 'across' ? 'ACROSS' : 'DOWN'}
            </button>
          ) : null}

          {row.map((char) => (
            <button
              key={char}
              className="key-btn"
              onClick={() => enterLetter(char, true)}
            >
              {char}
            </button>
          ))}

          {rIdx === 2 ? (
            <button
              className="key-btn action-key"
              onClick={eraseCell}
              title="Backspace"
            >
              <Delete size={18} />
            </button>
          ) : null}
        </div>
      ))}
    </div>
  )
}
