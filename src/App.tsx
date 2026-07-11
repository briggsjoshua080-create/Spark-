import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useSettings } from './store/settings'
import { setSoundEnabled } from './lib/sound'
import { useHtmlLang } from './i18n'
import { TabBar, type Tab } from './components/ui/TabBar'
import { DeckScreen } from './screens/DeckScreen'
import { LibraryScreen } from './screens/LibraryScreen'
import { ProgressScreen } from './screens/ProgressScreen'
import { YouScreen } from './screens/YouScreen'
import { Onboarding } from './components/onboarding/Onboarding'
import { SplashScreen } from './components/splash/SplashScreen'
import './App.css'

export default function App() {
  useHtmlLang()
  const onboarded = useSettings((s) => s.onboarded)
  const soundOn = useSettings((s) => s.soundOn)
  const [tab, setTab] = useState<Tab>('deck')
  const [splashDone, setSplashDone] = useState(false)

  useEffect(() => {
    setSoundEnabled(soundOn)
  }, [soundOn])

  // The splash is an opaque overlay: the app mounts behind it, so by the
  // time it fades there is real UI underneath — never a blank gap.
  const splash = !splashDone && (
    <SplashScreen onDone={() => setSplashDone(true)} />
  )

  if (!onboarded)
    return (
      <>
        <Onboarding />
        {splash}
      </>
    )

  return (
    <div className="app">
      {splash}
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
            {tab === 'library' && <LibraryScreen />}
            {tab === 'progress' && <ProgressScreen />}
            {tab === 'you' && <YouScreen />}
          </motion.div>
        </AnimatePresence>
      </main>
      <TabBar active={tab} onChange={setTab} />
    </div>
  )
}
