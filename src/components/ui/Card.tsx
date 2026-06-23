import { motion } from 'motion/react'
import type { ComponentPropsWithoutRef } from 'react'

type CardTone = 'default' | 'accent' | 'quiet'

type CardProps = ComponentPropsWithoutRef<typeof motion.section> & {
  tone?: CardTone
}

export function Card({
  children,
  className = '',
  tone = 'default',
  ...props
}: CardProps) {
  return (
    <motion.section
      className={('card card--' + tone + ' ' + className).trim()}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      {...props}
    >
      {children}
    </motion.section>
  )
}
