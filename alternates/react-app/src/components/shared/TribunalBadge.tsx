import { getTribunalTextColor } from '../../utils/calcUtils'
import { cn } from '../../lib/utils'

interface TribunalBadgeProps {
  tribunal: string
  className?: string
}

export function TribunalBadge({ tribunal, className }: TribunalBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded border text-xs font-semibold',
        getTribunalTextColor(tribunal),
        className
      )}
    >
      {tribunal}
    </span>
  )
}
