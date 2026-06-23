import { Card } from './Card'

type StatusBlockProps = {
  action?: React.ReactNode
  message: string
  title: string
}

export function StatusBlock({ action, message, title }: StatusBlockProps) {
  return (
    <Card className="status-block" tone="quiet">
      <h2>{title}</h2>
      <p>{message}</p>
      {action ? <div className="status-block__action">{action}</div> : null}
    </Card>
  )
}
