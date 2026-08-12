/**
 * @fileoverview Root application component for Crossword Master.
 * Controls routing between Menu and GameScreen, themes, font variants, and modals.
 */

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useGameStore } from '@/store/gameStore.ts'
import { useSettingsStore } from '@/store/settingsStore.ts'
import { useStatsStore, type Achievement } from '@/store/statsStore.ts'
import { Header } from './components/Header/Header.tsx'
import { Menu } from './components/Menu/Menu.tsx'
import { GameScreen } from './components/Game/GameScreen.tsx'
import { SettingsModal } from './components/Modals/SettingsModal.tsx'
import { StatsModal } from './components/Modals/StatsModal.tsx'
import { WinModal } from './components/Modals/WinModal.tsx'
import { GameOverModal } from './components/Modals/GameOverModal.tsx'
import { OnboardingModal } from './components/Modals/OnboardingModal.tsx'

const ONBOARDING_KEY = 'crossword-onboarded'

export default function App() {
  const { phase, startNewGame, difficulty, reset } = useGameStore()
  const { theme, fontStyle } = useSettingsStore()
  const { loadStats } = useStatsStore()

  const [showSettings, setShowSettings] = useState(false)
  const [showStats, setShowStats] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [winAchievements, setWinAchievements] = useState<Achievement[]>([])

  // Load IndexedDB stats on mount
  useEffect(() => {
    loadStats()
  }, [loadStats])

  // Show onboarding for first-time users
  useEffect(() => {
    if (!localStorage.getItem(ONBOARDING_KEY)) {
      setShowOnboarding(true)
    }
  }, [])

  // Apply theme & font custom attributes to html element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.setAttribute('data-font', fontStyle)
  }, [theme, fontStyle])

  const handleWin = (achievements: Achievement[]) => {
    setWinAchievements(achievements)
  }

  const handleOnboardingClose = () => {
    localStorage.setItem(ONBOARDING_KEY, '1')
    setShowOnboarding(false)
  }

  const handleHome = () => {
    reset()
  }

  return (
    <div className="app-container">
      <Header
        onOpenSettings={() => setShowSettings(true)}
        onOpenStats={() => setShowStats(true)}
        onHome={handleHome}
      />

      <main className="main-content" role="main">
        <AnimatePresence mode="wait">
          {phase === 'menu' ? (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              style={{ width: '100%', display: 'flex', justifyContent: 'center' }}
            >
              <Menu onShowOnboarding={() => setShowOnboarding(true)} />
            </motion.div>
          ) : (
            <motion.div
              key="game"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              style={{ width: '100%' }}
            >
              <GameScreen onWin={handleWin} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Modals */}
      <AnimatePresence>
        {showSettings && <SettingsModal onClose={() => setShowSettings(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {showStats && <StatsModal onClose={() => setShowStats(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {showOnboarding && <OnboardingModal onClose={handleOnboardingClose} />}
      </AnimatePresence>

      <AnimatePresence>
        {phase === 'won' && (
          <WinModal
            newAchievements={winAchievements}
            onNewGame={() => {
              setWinAchievements([])
              startNewGame(difficulty)
            }}
            onMenu={() => {
              setWinAchievements([])
              handleHome()
            }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === 'lost' && (
          <GameOverModal
            onRetry={() => {
              startNewGame(difficulty)
            }}
            onMenu={() => {
              handleHome()
            }}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
