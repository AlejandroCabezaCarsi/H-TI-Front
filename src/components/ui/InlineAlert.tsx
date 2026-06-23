type InlineAlertTone = 'info' | 'success' | 'error'

type InlineAlertProps = {
  children: string
  tone?: InlineAlertTone
}

export function InlineAlert({ children, tone = 'info' }: InlineAlertProps) {
  return (
    <p className={'inline-alert inline-alert--' + tone} role={tone === 'error' ? 'alert' : 'status'}>
      {children}
    </p>
  )
}
