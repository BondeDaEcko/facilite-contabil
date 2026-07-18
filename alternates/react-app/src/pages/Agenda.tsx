import { useState } from 'react'
import { useProcessoStore } from '../store/processoStore'
import { useEquipeStore } from '../store/equipeStore'
import { Avatar } from '../components/shared/Avatar'
import { TribunalBadge } from '../components/shared/TribunalBadge'
import { isSameDay, format, startOfMonth, endOfMonth, eachDayOfInterval, addMonths, subMonths, startOfWeek, endOfWeek } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '../lib/utils'

type AgendaView = 'mensal' | 'semanal'

export function Agenda() {
  const { processos } = useProcessoStore()
  const { funcionarios } = useEquipeStore()

  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [view, setView] = useState<AgendaView>('mensal')

  const audiencias = processos.flatMap(p =>
    p.audiencias.map(a => ({ ...a, processo: p }))
  )

  const prazos = processos
    .filter(p => p.prazoFatal)
    .map(p => ({ processo: p, date: p.prazoFatal! }))

  const getEventsForDay = (day: Date) => {
    const dayAudiencias = audiencias.filter(a => isSameDay(a.dataHora, day))
    const dayPrazos = prazos.filter(p => isSameDay(p.date, day))
    return { audiencias: dayAudiencias, prazos: dayPrazos }
  }

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const calStart = startOfWeek(monthStart, { weekStartsOn: 0 })
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 0 })
  const allDays = eachDayOfInterval({ start: calStart, end: calEnd })

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 0 })
  const weekEnd = endOfWeek(currentDate, { weekStartsOn: 0 })
  const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd })

  const selectedEvents = getEventsForDay(selectedDate)

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Agenda</h1>
        <div className="flex items-center bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setView('mensal')}
            className={cn('px-3 py-1.5 rounded-md text-sm font-medium transition-colors', view === 'mensal' ? 'bg-white shadow' : 'text-gray-600')}
          >
            Mensal
          </button>
          <button
            onClick={() => setView('semanal')}
            className={cn('px-3 py-1.5 rounded-md text-sm font-medium transition-colors', view === 'semanal' ? 'bg-white shadow' : 'text-gray-600')}
          >
            Semanal
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            {/* Nav */}
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setCurrentDate(view === 'mensal' ? subMonths(currentDate, 1) : new Date(currentDate.setDate(currentDate.getDate() - 7)))}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h2 className="font-semibold text-gray-900 capitalize">
                {format(currentDate, view === 'mensal' ? 'MMMM yyyy' : "'Semana de' dd/MM/yyyy", { locale: ptBR })}
              </h2>
              <button
                onClick={() => setCurrentDate(view === 'mensal' ? addMonths(currentDate, 1) : new Date(currentDate.setDate(currentDate.getDate() + 7)))}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {view === 'mensal' ? (
              <>
                {/* Weekday headers */}
                <div className="grid grid-cols-7 mb-2">
                  {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(d => (
                    <div key={d} className="text-center text-xs font-medium text-gray-500 py-1">{d}</div>
                  ))}
                </div>

                <div className="grid grid-cols-7">
                  {allDays.map(day => {
                    const events = getEventsForDay(day)
                    const isCurrentMonth = day.getMonth() === currentDate.getMonth()
                    const isSelected = isSameDay(day, selectedDate)
                    const isToday_ = isSameDay(day, new Date())

                    return (
                      <button
                        key={day.toISOString()}
                        onClick={() => setSelectedDate(day)}
                        className={cn(
                          'relative h-14 p-1 border border-transparent rounded-lg flex flex-col items-center transition-colors',
                          !isCurrentMonth && 'opacity-30',
                          isSelected && 'bg-blue-600 text-white',
                          isToday_ && !isSelected && 'bg-blue-50 font-bold',
                          !isSelected && 'hover:bg-gray-50'
                        )}
                      >
                        <span className="text-sm">{day.getDate()}</span>
                        <div className="flex gap-0.5 mt-0.5">
                          {events.prazos.length > 0 && (
                            <div className={cn('w-1.5 h-1.5 rounded-full', isSelected ? 'bg-white' : 'bg-red-500')} />
                          )}
                          {events.audiencias.length > 0 && (
                            <div className={cn('w-1.5 h-1.5 rounded-full', isSelected ? 'bg-white' : 'bg-green-500')} />
                          )}
                        </div>
                      </button>
                    )
                  })}
                </div>
              </>
            ) : (
              /* Weekly view */
              <div className="grid grid-cols-7 gap-2">
                {weekDays.map(day => {
                  const events = getEventsForDay(day)
                  const isSelected = isSameDay(day, selectedDate)
                  const isToday_ = isSameDay(day, new Date())

                  return (
                    <button
                      key={day.toISOString()}
                      onClick={() => setSelectedDate(day)}
                      className={cn(
                        'flex flex-col gap-1 p-2 rounded-lg border transition-colors',
                        isSelected ? 'border-blue-500 bg-blue-50' :
                        isToday_ ? 'border-blue-200 bg-blue-50/50' : 'border-gray-100 hover:border-gray-200'
                      )}
                    >
                      <span className="text-xs text-gray-500 capitalize">
                        {format(day, 'EEE', { locale: ptBR })}
                      </span>
                      <span className={cn('text-lg font-semibold', isSelected ? 'text-blue-600' : 'text-gray-900')}>
                        {day.getDate()}
                      </span>
                      {events.prazos.map((_p, i) => (
                        <div key={i} className="text-xs bg-red-100 text-red-700 rounded px-1 py-0.5 truncate">
                          ⚖ Prazo
                        </div>
                      ))}
                      {events.audiencias.map((a, i) => (
                        <div key={i} className="text-xs bg-green-100 text-green-700 rounded px-1 py-0.5 truncate">
                          📅 {a.tipo}
                        </div>
                      ))}
                    </button>
                  )
                })}
              </div>
            )}

            <div className="flex gap-4 mt-3 text-xs text-gray-500">
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 bg-red-500 rounded-full" /> Prazo</div>
              <div className="flex items-center gap-1.5"><div className="w-2 h-2 bg-green-500 rounded-full" /> Audiência</div>
            </div>
          </div>
        </div>

        {/* Day detail */}
        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-200 p-4">
            <h2 className="font-semibold text-gray-900 mb-1">
              {format(selectedDate, "dd 'de' MMMM", { locale: ptBR })}
            </h2>
            <p className="text-xs text-gray-400 mb-3 capitalize">
              {format(selectedDate, 'EEEE', { locale: ptBR })}
            </p>

            {selectedEvents.audiencias.length === 0 && selectedEvents.prazos.length === 0 && (
              <p className="text-sm text-gray-400">Nenhum evento neste dia.</p>
            )}

            {selectedEvents.audiencias.map(a => {
              const resp = funcionarios.find(f => f.id === a.responsavelId)
              return (
                <div key={a.id} className="mb-3 p-3 bg-green-50 border border-green-100 rounded-lg">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-sm text-green-700">{a.tipo}</p>
                      <p className="text-xs text-gray-600 mt-0.5">{a.processo.titulo}</p>
                      <p className="text-xs text-gray-500">{a.local}</p>
                    </div>
                    <TribunalBadge tribunal={a.processo.tribunal} />
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs font-semibold text-green-700">
                      {a.dataHora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}h
                    </span>
                    {resp && <Avatar funcionario={resp} size="xs" showTooltip />}
                  </div>
                </div>
              )
            })}

            {selectedEvents.prazos.map(({ processo }) => (
              <div key={processo.id} className="mb-3 p-3 bg-red-50 border border-red-100 rounded-lg">
                <p className="font-semibold text-sm text-red-700">Prazo Fatal</p>
                <p className="text-xs text-gray-700 mt-0.5">{processo.titulo}</p>
                <p className="text-xs text-gray-500">{processo.cliente}</p>
                <TribunalBadge tribunal={processo.tribunal} className="mt-2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
