import type { ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import './Sheet.css'

interface Props {
  open: boolean
  onClose?: () => void
  children: ReactNode
  /** allow dismissing by tapping the backdrop (default true) */
  dismissable?: boolean
}

/** Bottom sheet — the app's one modal surface, used for completion + coach. */
export function Sheet({ open, onClose, children, dismissable = true }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={dismissable ? onClose : undefined}
          />
          <motion.div
            className="sheet"
            role="dialog"
            aria-modal="true"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
          >
            <div className="sheet__handle" aria-hidden="true" />
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
