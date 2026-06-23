import type { InputHTMLAttributes, ReactNode } from 'react'

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  error?: string
  hint?: string
  label: string
  rightSlot?: ReactNode
}

export function Field({
  className = '',
  error,
  hint,
  id,
  label,
  rightSlot,
  ...props
}: FieldProps) {
  const inputId = id ?? props.name

  return (
    <label className={('field ' + className).trim()} htmlFor={inputId}>
      <span className="field__label">{label}</span>
      <span className="field__control">
        <input id={inputId} {...props} />
        {rightSlot ? <span className="field__slot">{rightSlot}</span> : null}
      </span>
      {hint ? <span className="field__hint">{hint}</span> : null}
      {error ? <span className="field__error">{error}</span> : null}
    </label>
  )
}
