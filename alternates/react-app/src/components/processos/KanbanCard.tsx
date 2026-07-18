import { useNavigate } from 'react-router-dom'
import { Calendar, CheckSquare } from 'lucide-react'
import type { Processo } from '../../types'
import { useEquipeStore } from '../../store/equipeStore'
import { useProcessoStore } from '../../store/processoStore'
import { Avatar, AvatarStack } from '../shared/Avatar'
import { PrazoBadge } from '../shared/PrazoBadge'
import { ProgressBar } from '../shared/ProgressBar'
import { TribunalBadge } from '../shared/TribunalBadge'
import { calcProgress, getTribunalColor, getPrioridadeColor } from '../../utils/calcUtils'
import { cn } from '../../lib/utils'

interface KanbanCardProps {
  processo: Processo
}

export function KanbanCard({ processo }: KanbanCardProps) {
  const navigate = useNavigate()
  const { funcionarios } = useEquipeStore()
  const { updateTarefa } = useProcessoStore()

  const equipe = funcionarios.filter(f => processo.equipeIds.includes(f.id))
  const progress = calcProgress(processo.tarefas)
  const visibleTasks = processo.tarefas.slice(0, 3)

  const tribunalColorBar = getTribunalColor(processo.tribunal)

  return (
    <div
      className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden"
      onClick={() => navigate(`/processos/${processo.id}`)}
    >
      {/* Tribunal color bar */}
      <div className={cn('h-1.5 w-full', tribunalColorBar)} />

      <div className="p-3 space-y-2.5">
        {/* Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs text-gray-400 font-mono truncate">{processo.numeroCNJ}</p>
            <p className="font-semibold text-sm text-gray-900 leading-tight mt-0.5 line-clamp-2">
              {processo.titulo}
            </p>
          </div>
          <div className={cn('w-2 h-2 rounded-full flex-shrink-0 mt-1', getPrioridadeColor(processo.prioridade))} />
        </div>

        {/* Client + type */}
        <div>
          <p className="text-xs text-gray-600 truncate font-medium">{processo.cliente}</p>
          <p className="text-xs text-gray-400 truncate">{processo.tipoAcao}</p>
        </div>

        {/* Tribunal + prazo */}
        <div className="flex items-center gap-2 flex-wrap">
          <TribunalBadge tribunal={processo.tribunal} />
          {processo.prazoFatal && <PrazoBadge date={processo.prazoFatal} />}
        </div>

        {/* Tasks preview */}
        {visibleTasks.length > 0 && (
          <div className="space-y-1">
            {visibleTasks.map(t => {
              const resp = funcionarios.find(f => f.id === t.responsavelId)
              return (
                <div
                  key={t.id}
                  className="flex items-center gap-2"
                  onClick={e => {
                    e.stopPropagation()
                    updateTarefa(processo.id, t.id, {
                      status: t.status === 'concluida' ? 'pendente' : 'concluida'
                    })
                  }}
                >
                  <input
                    type="checkbox"
                    checked={t.status === 'concluida'}
                    onChange={() => {}}
                    className="w-3 h-3 rounded text-blue-600 cursor-pointer"
                  />
                  <p className={cn(
                    'text-xs flex-1 truncate',
                    t.status === 'concluida' ? 'line-through text-gray-400' : 'text-gray-700'
                  )}>
                    {t.titulo}
                  </p>
                  {resp && <Avatar funcionario={resp} size="xs" showTooltip />}
                </div>
              )
            })}
            {processo.tarefas.length > 3 && (
              <p className="text-xs text-gray-400 pl-5">+{processo.tarefas.length - 3} tarefas</p>
            )}
          </div>
        )}

        {/* Progress */}
        <ProgressBar value={progress} showLabel className="mt-1" />

        {/* Footer */}
        <div className="flex items-center justify-between pt-1">
          <AvatarStack funcionarios={equipe} max={3} />
          <div className="flex items-center gap-1 text-xs text-gray-400">
            <CheckSquare className="w-3 h-3" />
            {processo.tarefas.filter(t => t.status === 'concluida').length}/{processo.tarefas.length}
            {processo.audiencias.length > 0 && (
              <>
                <Calendar className="w-3 h-3 ml-1" />
                {processo.audiencias.length}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
