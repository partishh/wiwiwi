/**
 * @fileoverview Preferences Zustand store for Crossword Master.
 */

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { soundEngine } from '@/utils/sounds.ts'

export type Theme =
  | 'midnight'
  | 'coffee'
  | 'library'
  | 'forest'
  | 'clay'
  | 'autumn'
  | 'sakura'
  | 'ocean'
  | 'lavender'

export type FontStyle = 'classic' | 'modern'

interface SettingsState {
  theme: Theme
  fontStyle: FontStyle
  soundEnabled: boolean
  autoAdvance: boolean
  skipFilled: boolean
  colorblindMode: boolean

  setTheme: (theme: Theme) => void
  setFontStyle: (font: FontStyle) => void
  toggleSound: () => void
  toggleAutoAdvance: () => void
  toggleSkipFilled: () => void
  toggleColorblindMode: () => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'midnight',
      fontStyle: 'classic',
      soundEnabled: true,
      autoAdvance: true,
      skipFilled: true,
      colorblindMode: false,

      setTheme: (theme) => set({ theme }),
      setFontStyle: (fontStyle) => set({ fontStyle }),
      toggleSound: () =>
        set((state) => {
          const next = !state.soundEnabled
          soundEngine.setEnabled(next)
          return { soundEnabled: next }
        }),
      toggleAutoAdvance: () => set((state) => ({ autoAdvance: !state.autoAdvance })),
      toggleSkipFilled: () => set((state) => ({ skipFilled: !state.skipFilled })),
      toggleColorblindMode: () => set((state) => ({ colorblindMode: !state.colorblindMode })),
    }),
    {
      name: 'crossword-settings',
    }
  )
)
