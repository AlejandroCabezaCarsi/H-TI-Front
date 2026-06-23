import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

type ButtonProps = Omit<HTMLMotionProps<'button'>, 'children'> & {
  children: ReactNode
  icon?: ReactNode
  variant?: ButtonVariant
}

export function Button({
  children,
  className = '',
  icon,
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <motion.button
      className={('button button--' + variant + ' ' + className).trim()}
      type={type}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {icon ? <span className="button__icon">{icon}</span> : null}
      <span>{children}</span>
    </motion.button>
  )
}
