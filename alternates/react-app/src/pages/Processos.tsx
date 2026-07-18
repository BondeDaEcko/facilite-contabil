import { useState } from 'react'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import type { DropResult } from '@hello-pangea/dnd'
import { Plus, Filter, List, Kanban } from 'lucide-react'
import { useProcessoStore } from '../store/processoStore'
import { useEquipeStore } from '../store/equipeStore'
import { KanbanCard } from '../components/processos/KanbanCard'
import { NovoProcessoModal } from '../components/processos/NovoProcessoModal'
import type { StatusProcesso } from '../types'
import { cn } from '../lib/utils'
import { useNavigate } from 'react-router-dom'
import { TribunalBadge } from '../components/shared/TribunalBadge'
import { PrazoBadge } from '../components/shared/PrazoBadge'
import { Avatar } from '../components/shared/Avatar'
import { ProgressBar } from '../components/shared/ProgressBar'
import { calcProgress, getStatusLabel } from '../utils/calcUtils'

const columns: { id: StatusProcesso; label: string; color: string }[] = [
  { id: 'entrada', label: 'Entrada / Distribuído', color: 'border-gray-400' },
  { id: 'andamento', label: 'Em Andamento', color: 'border-blue-400' },
  { id: 'prazo_critico', label: 'Prazo Crítico', color: 'border-red-400' },
  { id: 'concluido', label: 'Concluído', color: 'border-green-400' },
]

type ViewType = 'kanban' | 'lista'

export function Processos() {
  const { processos, moveProcesso } = useProcessoStore()
  const { funcionarios } = useEquipeStore()
  const navigate = useNavigate()

  const [view, setView] = useState<ViewType>('kanban')
  const [showModal, setShowModal] = useState(false)
  const [filterTribunal, setFilterTribunal] = useState('')
  const [filterPrioridade, setFilterPrioridade] = useState('')
  const [filterResponsavel, setFilterResponsavel] = useState('')

  const filtered = processos.filter(p => {
    if (filterTribunal && p.tribunal !== filterTribunal) return false
    if (filterPrioridade && p.prioridade !== filterPrioridade) return false
    if (filterResponsavel && p.responsavelId !== filterResponsavel) return false
    return true
  })

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return
    const newStatus = result.destination.droppableId as StatusProcesso
    moveProcesso(result.draggableId, newStatus)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 md:px-6 py-4 no-print">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold text-gray-900">Processos</h1>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            Novo Processo
          </button>
        </div>

        {/* View toggle + filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setView('kanban')}
              className={cn('flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-colors', view === 'kanban' ? 'bg-white shadow text-gray-900' : 'text-gray-600')}
            >
              <Kanban className="w-4 h-4" /> Kanban
            </button>
            <button
              onClick={() => setView('lista')}
              className={cn('flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium transition-colors', view === 'lista' ? 'bg-white shadow text-gray-900' : 'text-gray-600')}
            >
              <List className="w-4 h-4" /> Lista
            </button>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-gray-400" />
            <select
              value={filterTribunal}
              onChange={e => setFilterTribunal(e.target.value)}
              className="border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Todos tribunais</option>
              {['TJSP', 'TRT', 'TRF', 'STJ', 'STF'].map(t => <option key={t} value={t}>{t}</option>)}
            </select>

            <select
              value={filterPrioridade}
              onChange={e => setFilterPrioridade(e.target.value)}
              className="border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Todas prioridades</option>
              <option value="alta">Alta</option>
              <option value="media">Média</option>
              <option value="baixa">Baixa</option>
            </select>

            <select
              value={filterResponsavel}
              onChange={e => setFilterResponsavel(e.target.value)}
              className="border border-gray-200 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Todos responsáveis</option>
              {funcionarios.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto">
        {view === 'kanban' ? (
          <DragDropContext onDragEnd={handleDragEnd}>
            <div className="flex gap-4 p-4 md:p-6 h-full min-w-max">
              {columns.map(col => {
                const colProcessos = filtered.filter(p => p.status === col.id)
                return (
                  <div key={col.id} className="w-72 flex-shrink-0 flex flex-col">
                    <div className={cn('flex items-center justify-between mb-3 pb-2 border-b-2', col.color)}>
                      <h3 className="font-semibold text-sm text-gray-700">{col.label}</h3>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">
                        {colProcessos.length}
                      </span>
                    </div>

                    <Droppable droppableId={col.id}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.droppableProps}
                          className={cn(
                            'flex-1 kanban-column space-y-3 rounded-lg p-2 min-h-32 transition-colors',
                            snapshot.isDraggingOver ? 'bg-blue-50' : 'bg-gray-50'
                          )}
                        >
                          {colProcessos.map((processo, index) => (
                            <Draggable key={processo.id} draggableId={processo.id} index={index}>
                              {(provided, snapshot) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  className={cn(snapshot.isDragging && 'rotate-1 shadow-xl')}
                                >
                                  <KanbanCard processo={processo} />
                                </div>
                              )}
                            </Draggable>
                          ))}
                          {provided.placeholder}
                        </div>
                      )}
                    </Droppable>
                  </div>
                )
              })}
            </div>
          </DragDropContext>
        ) : (
          <div className="p-4 md:p-6">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left px-4 py-3 font-medium text-gray-700">Processo</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-700 hidden md:table-cell">Cliente</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-700 hidden lg:table-cell">Tribunal</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-700 hidden lg:table-cell">Status</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-700 hidden xl:table-cell">Progresso</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-700">Prazo</th>
                    <th className="text-left px-4 py-3 font-medium text-gray-700 hidden md:table-cell">Resp.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filtered.map(p => {
                    const resp = funcionarios.find(f => f.id === p.responsavelId)
                    const progress = calcProgress(p.tarefas)
                    return (
                      <tr
                        key={p.id}
                        onClick={() => navigate(`/processos/${p.id}`)}
                        className="hover:bg-gray-50 cursor-pointer"
                      >
                        <td className="px-4 py-3">
                          <p className="font-medium text-gray-900 truncate max-w-xs">{p.titulo}</p>
                          <p className="text-xs text-gray-400 font-mono">{p.numeroCNJ}</p>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <p className="text-gray-700 truncate max-w-xs">{p.cliente}</p>
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell">
                          <TribunalBadge tribunal={p.tribunal} />
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell">
                          <span className="text-xs text-gray-600">{getStatusLabel(p.status)}</span>
                        </td>
                        <td className="px-4 py-3 hidden xl:table-cell">
                          <ProgressBar value={progress} showLabel className="w-24" />
                        </td>
                        <td className="px-4 py-3">
                          <PrazoBadge date={p.prazoFatal} />
                          {!p.prazoFatal && <span className="text-xs text-gray-400">-</span>}
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          {resp && <Avatar funcionario={resp} size="sm" showTooltip />}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <NovoProcessoModal open={showModal} onClose={() => setShowModal(false)} />
    </div>
  )
}
