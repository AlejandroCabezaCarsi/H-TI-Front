import { AnimatePresence, motion } from 'motion/react'
import type { ReactNode } from 'react'

type AppShellProps = {
  children: ReactNode
  onCreatePoll: () => void
}

export function AppShell({ children, onCreatePoll }: AppShellProps) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <button className="brand" type="button" onClick={onCreatePoll}>
          <span className="brand__mark">HP</span>
          <span>Hubblr Polls</span>
        </button>

        <button className="topbar__link" type="button" onClick={onCreatePoll}>
          New poll
        </button>
      </header>

      <AnimatePresence mode="wait">
        <motion.main
          key={window.location.pathname}
          className="page"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
        >
          {children}
        </motion.main>
      </AnimatePresence>
    </div>
  )
}
