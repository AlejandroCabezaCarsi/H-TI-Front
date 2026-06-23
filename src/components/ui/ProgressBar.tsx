import { motion } from 'motion/react'

type ProgressBarProps = {
  label: string
  percentage: number
  votes: number
}

export function ProgressBar({ label, percentage, votes }: ProgressBarProps) {
  return (
    <div className="result-bar">
      <div className="result-bar__meta">
        <span>{label}</span>
        <strong>
          {percentage}% · {votes} {votes === 1 ? 'vote' : 'votes'}
        </strong>
      </div>
      <div className="result-bar__track">
        <motion.div
          className="result-bar__fill"
          initial={{ width: 0 }}
          animate={{ width: Math.max(percentage, votes > 0 ? 2 : 0) + '%' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
