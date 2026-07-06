import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useSettings } from './store/settings'
import { setSoundEnabled } from './lib/sound'
import { useHtmlLang } from './i18n'
import { TabBar, type Tab } from './components/ui/TabBar'
import { DeckScreen } from './screens/DeckScreen'
import { ProgressScreen } from './screens/ProgressScreen'
import { YouScreen } from './screens/YouScreen'
import { Onboarding } from './components/onboarding/Onboarding'
import './App.css'

export default function App() {
  useHtmlLang()
  const onboarded = useSettings((s) => s.onboarded)
  const soundOn = useSettings((s) => s.soundOn)
  const [tab, setTab] = useState<Tab>('deck')

  useEffect(() => {
    setSoundEnabled(soundOn)
  }, [soundOn])

  if (!onboarded) return <Onboarding />

  return (
    <div className="app">
      <main className="app__screen">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={tab}
            className="app__screen-inner"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            {tab === 'deck' && <DeckScreen />}
            {tab === 'progress' && <ProgressScreen />}
            {tab === 'you' && <YouScreen />}
          </motion.div>
        </AnimatePresence>
      </main>
      <TabBar active={tab} onChange={setTab} />
    </div>
  )
}
