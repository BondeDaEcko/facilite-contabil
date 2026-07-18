import { getPrazoBadge } from '../../utils/dateUtils'
import { cn } from '../../lib/utils'

interface PrazoBadgeProps {
  date: Date | undefined
  className?: string
}

export function PrazoBadge({ date, className }: PrazoBadgeProps) {
  const badge = getPrazoBadge(date)
  if (!badge) return null

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold',
        badge.color,
        className
      )}
    >
      {badge.label}
    </span>
  )
}
