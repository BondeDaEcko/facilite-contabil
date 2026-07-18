import { useProcessoStore } from '../store/processoStore'
import { useEquipeStore } from '../store/equipeStore'
import { Avatar } from '../components/shared/Avatar'
import { PrazoBadge } from '../components/shared/PrazoBadge'
import { calcCarga, getPrioridadeColor } from '../utils/calcUtils'
import { isToday, isThisWeek } from 'date-fns'
import { cn } from '../lib/utils'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, CheckCircle2, Clock, Users } from 'lucide-react'

export function Equipe() {
  const { processos } = useProcessoStore()
  const { funcionarios } = useEquipeStore()
  const navigate = useNavigate()

  const allTarefas = processos.flatMap(p => p.tarefas.map(t => ({ ...t, processo: p })))

  const metrics = {
    abertas: allTarefas.filter(t => t.status !== 'concluida' && t.status !== 'cancelada').length,
    urgentesHoje: allTarefas.filter(t => t.prazo && isToday(t.prazo) && t.status !== 'concluida').length,
    concluidasSemana: allTarefas.filter(t => t.status === 'concluida' && isThisWeek(t.updatedAt)).length,
    semResponsavel: allTarefas.filter(t => !t.responsavelId && t.status !== 'concluida').length,
  }

  const funcionarioData = funcionarios.map(f => {
    const tarefas = allTarefas.filter(t => t.responsavelId === f.id)
    const abertas = tarefas.filter(t => t.status !== 'concluida' && t.status !== 'cancelada')
    const urgentes = abertas.filter(t => t.prazo && isToday(t.prazo))
    const concluidas = tarefas.filter(t => t.status === 'concluida' && isThisWeek(t.updatedAt))
    const processos_ = new Set(tarefas.map(t => t.processoId)).size
    const carga = calcCarga(abertas.length)

    return { funcionario: f, tarefas, abertas, urgentes, concluidas, processos: processos_, carga }
  })

  // Sort by open tasks descending for ranking
  const ranked = [...funcionarioData].sort((a, b) => b.concluidas.length - a.concluidas.length)

  const maxTarefas = Math.max(...funcionarioData.map(f => f.abertas.length), 1)

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Equipe</h1>
        <p className="text-gray-500 text-sm mt-1">Visão geral da carga e performance da equipe</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard icon={<Clock className="w-5 h-5 text-blue-500" />} label="Tarefas Abertas" value={metrics.abertas} bg="bg-blue-50" color="text-blue-700" />
        <MetricCard icon={<AlertTriangle className="w-5 h-5 text-red-500" />} label="Urgentes Hoje" value={metrics.urgentesHoje} bg="bg-red-50" color="text-red-700" />
        <MetricCard icon={<CheckCircle2 className="w-5 h-5 text-green-500" />} label="Concluídas na Semana" value={metrics.concluidasSemana} bg="bg-green-50" color="text-green-700" />
        <MetricCard icon={<Users className="w-5 h-5 text-purple-500" />} label="Sem Responsável" value={metrics.semResponsavel} bg="bg-purple-50" color="text-purple-700" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left: team cards */}
        <div className="space-y-4">
          {funcionarioData.map(({ funcionario: f, abertas, urgentes, concluidas, processos: proc, carga }) => (
            <div key={f.id} className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-start gap-3">
                <Avatar funcionario={f} size="md" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="font-semibold text-gray-900">{f.nome}</p>
                      <p className="text-xs text-gray-500">{f.cargo}{f.oab ? ` · ${f.oab}` : ''}</p>
                    </div>
                    <span className={cn(
                      'text-xs px-2 py-1 rounded-full font-semibold',
                      carga.label === 'Crítico' ? 'bg-red-100 text-red-700' :
                      carga.label === 'Alta' ? 'bg-yellow-100 text-yellow-700' :
                      carga.label === 'Normal' ? 'bg-blue-100 text-blue-700' :
                      'bg-green-100 text-green-700'
                    )}>
                      {carga.label}
                    </span>
                  </div>

                  {/* Capacity bar */}
                  <div className="mt-2">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Capacidade</span>
                      <span>{Math.round(carga.percent)}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={cn('h-full rounded-full transition-all', carga.color)}
                        style={{ width: `${carga.percent}%` }}
                      />
                    </div>
                  </div>

                  {/* Counters */}
                  <div className="grid grid-cols-4 gap-2 mt-3 text-center">
                    {[
                      { label: 'Urgentes', value: urgentes.length, color: 'text-red-600' },
                      { label: 'Abertas', value: abertas.length, color: 'text-blue-600' },
                      { label: 'Concluídas', value: concluidas.length, color: 'text-green-600' },
                      { label: 'Processos', value: proc, color: 'text-purple-600' },
                    ].map(c => (
                      <div key={c.label} className="bg-gray-50 rounded-lg p-2">
                        <p className={cn('text-lg font-bold', c.color)}>{c.value}</p>
                        <p className="text-xs text-gray-500">{c.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Urgent tasks */}
                  {urgentes.length > 0 && (
                    <div className="mt-3 space-y-1">
                      <p className="text-xs font-semibold text-gray-600">Tarefas urgentes:</p>
                      {urgentes.slice(0, 3).map(t => (
                        <div
                          key={t.id}
                          onClick={() => navigate(`/processos/${t.processoId}`)}
                          className="flex items-center gap-2 text-xs text-gray-700 hover:text-blue-600 cursor-pointer p-1.5 hover:bg-gray-50 rounded"
                        >
                          <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', getPrioridadeColor(t.prioridade))} />
                          <span className="truncate">{t.titulo}</span>
                          <PrazoBadge date={t.prazo} className="flex-shrink-0" />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right: charts + ranking */}
        <div className="space-y-4">
          {/* Bar chart */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="font-semibold text-gray-900 mb-4">Tarefas por Pessoa</h2>
            <div className="space-y-3">
              {funcionarioData.map(({ funcionario: f, abertas }) => (
                <div key={f.id} className="flex items-center gap-3">
                  <Avatar funcionario={f} size="xs" />
                  <span className="text-xs text-gray-600 w-24 truncate">{f.nome.split(' ')[0]}</span>
                  <div className="flex-1 h-6 bg-gray-100 rounded overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded flex items-center pl-2 transition-all"
                      style={{ width: `${(abertas.length / maxTarefas) * 100}%`, minWidth: abertas.length > 0 ? '2rem' : '0' }}
                    >
                      {abertas.length > 0 && (
                        <span className="text-xs text-white font-medium">{abertas.length}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Ranking */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="font-semibold text-gray-900 mb-4">Ranking da Semana</h2>
            <div className="space-y-3">
              {ranked.map(({ funcionario: f, concluidas }, index) => (
                <div key={f.id} className="flex items-center gap-3">
                  <span className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0',
                    index === 0 ? 'bg-yellow-400 text-white' :
                    index === 1 ? 'bg-gray-300 text-gray-700' :
                    index === 2 ? 'bg-orange-400 text-white' :
                    'bg-gray-100 text-gray-600'
                  )}>
                    {index + 1}
                  </span>
                  <Avatar funcionario={f} size="xs" />
                  <span className="text-sm text-gray-700 flex-1">{f.nome.split(' ').slice(0, 2).join(' ')}</span>
                  <span className="text-sm font-semibold text-green-600">{concluidas.length} ✓</span>
                </div>
              ))}
            </div>
          </div>

          {/* Redistribution suggestions */}
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="font-semibold text-gray-900 mb-3">Sugestões de Redistribuição</h2>
            {funcionarioData.filter(f => f.carga.label === 'Leve' || f.carga.label === 'Normal').length === 0 ? (
              <p className="text-sm text-gray-400">Equipe sobrecarregada - considere contratar.</p>
            ) : (
              <div className="space-y-2">
                {funcionarioData
                  .filter(f => f.carga.label === 'Leve' || f.carga.label === 'Normal')
                  .map(({ funcionario: f, carga }) => (
                    <div key={f.id} className="flex items-center gap-3 p-2 bg-green-50 rounded-lg">
                      <Avatar funcionario={f} size="xs" />
                      <span className="text-sm text-gray-700 flex-1">{f.nome.split(' ')[0]}</span>
                      <span className="text-xs text-green-600 font-medium">Capacidade livre — {carga.label}</span>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function MetricCard({ icon, label, value, bg, color }: {
  icon: React.ReactNode; label: string; value: number; bg: string; color: string
}) {
  return (
    <div className={cn('rounded-xl p-4 flex items-center gap-3', bg)}>
      {icon}
      <div>
        <p className={cn('text-2xl font-bold', color)}>{value}</p>
        <p className="text-xs text-gray-600">{label}</p>
      </div>
    </div>
  )
}
