import type { Funcionario } from '../../types'
import { getFuncionarioBgColor } from '../../utils/calcUtils'
import { cn } from '../../lib/utils'

interface AvatarProps {
  funcionario: Funcionario
  size?: 'xs' | 'sm' | 'md' | 'lg'
  className?: string
  showTooltip?: boolean
}

const sizeMap = {
  xs: 'w-5 h-5 text-[10px]',
  sm: 'w-7 h-7 text-xs',
  md: 'w-9 h-9 text-sm',
  lg: 'w-12 h-12 text-base',
}

export function Avatar({ funcionario, size = 'sm', className, showTooltip }: AvatarProps) {
  return (
    <div
      title={showTooltip ? funcionario.nome : undefined}
      className={cn(
        'rounded-full flex items-center justify-center text-white font-semibold select-none flex-shrink-0',
        getFuncionarioBgColor(funcionario.cor),
        sizeMap[size],
        className
      )}
    >
      {funcionario.iniciais}
    </div>
  )
}

interface AvatarStackProps {
  funcionarios: Funcionario[]
  max?: number
  size?: 'xs' | 'sm' | 'md'
}

export function AvatarStack({ funcionarios, max = 3, size = 'xs' }: AvatarStackProps) {
  const visible = funcionarios.slice(0, max)
  const extra = funcionarios.length - max

  return (
    <div className="flex -space-x-1">
      {visible.map((f) => (
        <Avatar key={f.id} funcionario={f} size={size} showTooltip className="ring-1 ring-white" />
      ))}
      {extra > 0 && (
        <div
          className={cn(
            'rounded-full flex items-center justify-center bg-gray-300 text-gray-700 font-semibold ring-1 ring-white',
            sizeMap[size]
          )}
        >
          +{extra}
        </div>
      )}
    </div>
  )
}
