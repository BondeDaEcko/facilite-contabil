import { useState } from 'react'
import { useProcessoStore } from '../store/processoStore'
import { useEquipeStore } from '../store/equipeStore'
import { differenceInDays, addDays, format, startOfWeek, isToday } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { getTribunalColor } from '../utils/calcUtils'
import { cn } from '../lib/utils'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const DAYS_TO_SHOW = 21

export function Gantt() {
  const { processos } = useProcessoStore()
  const { funcionarios } = useEquipeStore()

  const [startDate, setStartDate] = useState(() => startOfWeek(new Date(), { weekStartsOn: 1 }))
  const [filterResponsavel, setFilterResponsavel] = useState('')
  const [filterTribunal, setFilterTribunal] = useState('')

  const dates = Array.from({ length: DAYS_TO_SHOW }, (_, i) => addDays(startDate, i))

  const filtered = processos.filter(p => {
    if (filterResponsavel && p.responsavelId !== filterResponsavel) return false
    if (filterTribunal && p.tribunal !== filterTribunal) return false
    if (!p.prazoFatal) return false
    return true
  })

  const endDate = addDays(startDate, DAYS_TO_SHOW - 1)

  return (
    <div className="p-4 md:p-6 max-w-full">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Gantt de Prazos</h1>

        <div className="flex items-center gap-3 flex-wrap">
          <select
            value={filterTribunal}
            onChange={e => setFilterTribunal(e.target.value)}
            className="border border-gray-200 rounded-lg px-2 py-1.5 text-sm"
          >
            <option value="">Todos tribunais</option>
            {['TJSP', 'TRT', 'TRF', 'STJ', 'STF'].map(t => <option key={t} value={t}>{t}</option>)}
          </select>

          <select
            value={filterResponsavel}
            onChange={e => setFilterResponsavel(e.target.value)}
            className="border border-gray-200 rounded-lg px-2 py-1.5 text-sm"
          >
            <option value="">Todos responsáveis</option>
            {funcionarios.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
          </select>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setStartDate(d => addDays(d, -7))}
              className="p-2 hover:bg-gray-100 rounded-lg border border-gray-200"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-sm text-gray-600 whitespace-nowrap">
              {format(startDate, 'dd/MM', { locale: ptBR })} - {format(endDate, 'dd/MM/yyyy', { locale: ptBR })}
            </span>
            <button
              onClick={() => setStartDate(d => addDays(d, 7))}
              className="p-2 hover:bg-gray-100 rounded-lg border border-gray-200"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
        <table className="w-full min-w-max border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left px-4 py-3 font-medium text-gray-700 min-w-48 sticky left-0 bg-white z-10">Processo</th>
              {dates.map(date => (
                <th
                  key={date.toISOString()}
                  className={cn(
                    'px-2 py-3 text-center text-xs font-medium min-w-10',
                    isToday(date) ? 'bg-blue-50 text-blue-600' : 'text-gray-500',
                    date.getDay() === 0 || date.getDay() === 6 ? 'bg-gray-50' : ''
                  )}
                >
                  <div className="capitalize">{format(date, 'EEE', { locale: ptBR })}</div>
                  <div>{format(date, 'dd')}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 && (
              <tr>
                <td colSpan={DAYS_TO_SHOW + 1} className="text-center py-12 text-gray-400">
                  Nenhum processo com prazo neste período.
                </td>
              </tr>
            )}
            {filtered.map(p => {
              const prazo = p.prazoFatal!
              const daysUntilPrazo = differenceInDays(prazo, new Date())
              const barColor = daysUntilPrazo < 0 ? 'bg-red-900' :
                               daysUntilPrazo <= 3 ? 'bg-red-500' :
                               getTribunalColor(p.tribunal)

              return (
                <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 sticky left-0 bg-white z-10 border-r border-gray-100">
                    <p className="font-medium text-sm text-gray-900 truncate max-w-44">{p.titulo}</p>
                    <p className="text-xs text-gray-500 truncate">{p.cliente}</p>
                    <span className={cn(
                      'text-xs px-1.5 py-0.5 rounded font-medium',
                      p.tribunal === 'TJSP' ? 'bg-blue-100 text-blue-700' :
                      p.tribunal === 'TRT' ? 'bg-green-100 text-green-700' :
                      p.tribunal === 'TRF' ? 'bg-purple-100 text-purple-700' :
                      'bg-orange-100 text-orange-700'
                    )}>
                      {p.tribunal}
                    </span>
                  </td>
                  {dates.map(date => {
                    const isPrazo = differenceInDays(prazo, date) === 0
                    const isWeekend = date.getDay() === 0 || date.getDay() === 6

                    return (
                      <td
                        key={date.toISOString()}
                        className={cn(
                          'px-1 py-3 text-center',
                          isWeekend ? 'bg-gray-50/50' : '',
                          isToday(date) ? 'bg-blue-50/50' : ''
                        )}
                      >
                        {isPrazo && (
                          <div
                            className={cn(
                              'mx-auto w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold',
                              barColor
                            )}
                            title={`Prazo: ${p.titulo}`}
                          >
                            ⚖
                          </div>
                        )}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="flex gap-4 mt-3 text-xs text-gray-500">
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-blue-500 rounded" /> TJSP</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-green-500 rounded" /> TRT</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-purple-500 rounded" /> TRF</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-orange-500 rounded" /> STJ/STF</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-red-500 rounded" /> Crítico (&lt;3 dias)</div>
        <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-red-900 rounded" /> Atrasado</div>
      </div>
    </div>
  )
}
