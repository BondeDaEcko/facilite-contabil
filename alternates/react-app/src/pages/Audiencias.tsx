import { useState } from 'react'
import { useProcessoStore } from '../store/processoStore'
import { useEquipeStore } from '../store/equipeStore'
import { Avatar } from '../components/shared/Avatar'
import { TribunalBadge } from '../components/shared/TribunalBadge'
import { format, isToday, isSameMonth, startOfMonth, endOfMonth, eachDayOfInterval, startOfWeek, endOfWeek, isSameDay } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { MapPin, Video, Plus, ChevronLeft, ChevronRight, List, Calendar } from 'lucide-react'
import { cn } from '../lib/utils'
import type { Audiencia, Processo } from '../types'

type ViewType = 'lista' | 'calendario'

export function Audiencias() {
  const { processos } = useProcessoStore()
  const { funcionarios } = useEquipeStore()
  const [view, setView] = useState<ViewType>('lista')
  const [calMonth, setCalMonth] = useState(new Date())
  const [filterTribunal, setFilterTribunal] = useState('')
  const [filterModalidade, setFilterModalidade] = useState('')
  const [filterResponsavel, setFilterResponsavel] = useState('')

  const allAudiencias: (Audiencia & { processo: Processo })[] = processos.flatMap(p =>
    p.audiencias.map(a => ({ ...a, processo: p }))
  ).sort((a, b) => a.dataHora.getTime() - b.dataHora.getTime())

  const filtered = allAudiencias.filter(a => {
    if (filterTribunal && a.processo.tribunal !== filterTribunal) return false
    if (filterModalidade && a.modalidade !== filterModalidade) return false
    if (filterResponsavel && a.responsavelId !== filterResponsavel) return false
    return true
  })

  // Group by date
  const grouped = new Map<string, (Audiencia & { processo: Processo })[]>()
  filtered.forEach(a => {
    const key = format(a.dataHora, 'yyyy-MM-dd')
    const list = grouped.get(key) || []
    grouped.set(key, [...list, a])
  })

  // Calendar
  const monthStart = startOfMonth(calMonth)
  const monthEnd = endOfMonth(calMonth)
  const calDays = eachDayOfInterval({ start: startOfWeek(monthStart), end: endOfWeek(monthEnd) })

  return (
    <div className="p-4 md:p-6 bg-slate-50 min-h-full">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Audiências</h1>
          <p className="text-slate-500 text-sm mt-0.5">{filtered.length} audiências agendadas</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white rounded-xl border border-slate-200 p-1">
            <button onClick={() => setView('lista')} className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors', view === 'lista' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100')}>
              <List className="w-4 h-4" /> Lista
            </button>
            <button onClick={() => setView('calendario')} className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors', view === 'calendario' ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100')}>
              <Calendar className="w-4 h-4" /> Calendário
            </button>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 shadow-sm">
            <Plus className="w-4 h-4" /> Nova Audiência
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select value={filterTribunal} onChange={e => setFilterTribunal(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="">Todos os tribunais</option>
          {['TJSP','TRT','TRF','STJ','STF'].map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select value={filterModalidade} onChange={e => setFilterModalidade(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="">Todas as modalidades</option>
          <option value="presencial">Presencial</option>
          <option value="videoconferencia">Videoconferência</option>
        </select>
        <select value={filterResponsavel} onChange={e => setFilterResponsavel(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="">Todos os responsáveis</option>
          {funcionarios.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
        </select>
      </div>

      {view === 'lista' ? (
        <div className="space-y-6">
          {grouped.size === 0 && (
            <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center text-slate-400">
              Nenhuma audiência encontrada.
            </div>
          )}
          {Array.from(grouped.entries()).map(([dateKey, audiencias]) => {
            const date = new Date(dateKey + 'T00:00:00')
            return (
              <div key={dateKey}>
                <div className="flex items-center gap-3 mb-3">
                  <div className={cn(
                    'px-3 py-1.5 rounded-xl text-sm font-semibold',
                    isToday(date) ? 'bg-blue-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
                  )}>
                    {isToday(date) ? 'Hoje' : format(date, "EEEE, dd 'de' MMMM", { locale: ptBR })}
                  </div>
                  <span className="text-xs text-slate-400">{audiencias.length} audiência(s)</span>
                </div>
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {audiencias.map(a => {
                    const resp = funcionarios.find(f => f.id === a.responsavelId)
                    return (
                      <div key={a.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start justify-between gap-2 mb-3">
                          <div className="bg-blue-50 rounded-xl px-3 py-2 text-center">
                            <p className="text-xs text-blue-600 font-medium capitalize">{format(a.dataHora, 'EEE', { locale: ptBR })}</p>
                            <p className="text-lg font-bold text-blue-700">{format(a.dataHora, 'HH:mm')}</p>
                          </div>
                          <TribunalBadge tribunal={a.processo.tribunal} />
                        </div>
                        <p className="font-semibold text-slate-900 text-sm">{a.tipo}</p>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">{a.processo.titulo}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{a.processo.numeroCNJ}</p>
                        <div className="flex items-center gap-1 mt-2 text-xs text-slate-500">
                          {a.modalidade === 'presencial' ? <MapPin className="w-3 h-3" /> : <Video className="w-3 h-3 text-blue-500" />}
                          <span className="truncate">{a.local}</span>
                        </div>
                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                          <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', a.modalidade === 'presencial' ? 'bg-slate-100 text-slate-600' : 'bg-blue-100 text-blue-700')}>
                            {a.modalidade === 'presencial' ? 'Presencial' : 'Videoconferência'}
                          </span>
                          {resp && (
                            <div className="flex items-center gap-1.5">
                              <Avatar funcionario={resp} size="xs" />
                              <span className="text-xs text-slate-500">{resp.nome.split(' ')[0]}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => setCalMonth(m => { const n = new Date(m); n.setMonth(n.getMonth()-1); return n })} className="p-2 hover:bg-slate-100 rounded-xl">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <h2 className="font-semibold text-slate-900 capitalize">
              {format(calMonth, 'MMMM yyyy', { locale: ptBR })}
            </h2>
            <button onClick={() => setCalMonth(m => { const n = new Date(m); n.setMonth(n.getMonth()+1); return n })} className="p-2 hover:bg-slate-100 rounded-xl">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-7 text-center text-xs text-slate-500 mb-2">
            {['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(d => <div key={d} className="py-2 font-medium">{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {calDays.map(day => {
              const dayAudiencias = filtered.filter(a => isSameDay(a.dataHora, day))
              const inMonth = isSameMonth(day, calMonth)
              return (
                <div key={day.toISOString()} className={cn(
                  'min-h-20 p-1.5 rounded-xl border transition-colors',
                  !inMonth ? 'bg-slate-50 border-transparent' : 'bg-white border-slate-100 hover:border-slate-200',
                  isToday(day) && 'border-blue-300 bg-blue-50'
                )}>
                  <p className={cn('text-xs font-semibold mb-1', !inMonth ? 'text-slate-300' : isToday(day) ? 'text-blue-700' : 'text-slate-600')}>
                    {day.getDate()}
                  </p>
                  {dayAudiencias.slice(0, 2).map(a => (
                    <div key={a.id} className="text-xs bg-green-100 text-green-700 rounded-lg px-1 py-0.5 mb-0.5 truncate font-medium">
                      {format(a.dataHora, 'HH:mm')} {a.tipo}
                    </div>
                  ))}
                  {dayAudiencias.length > 2 && (
                    <div className="text-xs text-slate-400">+{dayAudiencias.length - 2}</div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
