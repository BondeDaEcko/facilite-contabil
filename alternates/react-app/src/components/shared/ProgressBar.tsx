import { cn } from '../../lib/utils'

interface ProgressBarProps {
  value: number
  className?: string
  showLabel?: boolean
  color?: string
}

export function ProgressBar({ value, className, showLabel, color = 'bg-blue-500' }: ProgressBarProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="flex-1 bg-gray-200 rounded-full h-1.5 overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all', color)}
          style={{ width: `${Math.min(value, 100)}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-gray-500 whitespace-nowrap">{value}%</span>
      )}
    </div>
  )
}
