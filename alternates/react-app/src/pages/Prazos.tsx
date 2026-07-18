import { useState } from 'react'
import { usePrazoStore } from '../store/prazoStore'
import { useProcessoStore } from '../store/processoStore'
import { useEquipeStore } from '../store/equipeStore'
import { Avatar } from '../components/shared/Avatar'
import { TribunalBadge } from '../components/shared/TribunalBadge'
import { differenceInDays, isToday, isTomorrow, isThisWeek } from 'date-fns'
import { formatDate } from '../utils/dateUtils'
import { Clock, Plus, AlertTriangle, CheckCircle2, X } from 'lucide-react'
import { cn } from '../lib/utils'
import type { Prazo } from '../types'

function getPrazoGroup(date: Date): 'hoje' | 'amanha' | 'semana' | 'futuro' | 'passado' {
  const diff = differenceInDays(date, new Date())
  if (diff < 0) return 'passado'
  if (isToday(date)) return 'hoje'
  if (isTomorrow(date)) return 'amanha'
  if (isThisWeek(date)) return 'semana'
  return 'futuro'
}

const groupConfig = {
  passado: { label: 'Atrasados', pillBg: 'bg-red-900', rowBg: 'bg-red-50 border-red-200', icon: '⚠' },
  hoje: { label: 'Hoje', pillBg: 'bg-red-500', rowBg: 'bg-red-50 border-red-200', icon: '🔴' },
  amanha: { label: 'Amanhã', pillBg: 'bg-orange-500', rowBg: 'bg-orange-50 border-orange-200', icon: '🟠' },
  semana: { label: 'Esta Semana', pillBg: 'bg-yellow-500', rowBg: 'bg-yellow-50 border-yellow-200', icon: '🟡' },
  futuro: { label: 'Próximas Semanas', pillBg: 'bg-green-500', rowBg: 'bg-white border-slate-200', icon: '🟢' },
}

export function Prazos() {
  const { prazos, updatePrazo, addPrazo } = usePrazoStore()
  const { processos } = useProcessoStore()
  const { funcionarios } = useEquipeStore()
  const [filterResp, setFilterResp] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ processoId: '', descricao: '', dataLimite: '', tipo: 'fatal', responsavelId: 'f1' })

  const filtered = prazos.filter(p => {
    if (filterResp && p.responsavelId !== filterResp) return false
    if (filterStatus && p.status !== filterStatus) return false
    return true
  }).sort((a, b) => a.dataLimite.getTime() - b.dataLimite.getTime())

  type GroupKey = keyof typeof groupConfig
  const groups: Record<GroupKey, (Prazo & { diff: number })[]> = { passado: [], hoje: [], amanha: [], semana: [], futuro: [] }
  filtered.forEach(p => {
    const group: GroupKey = getPrazoGroup(p.dataLimite)
    const diff = differenceInDays(p.dataLimite, new Date())
    groups[group].push({ ...p, diff })
  })

  const handleAdd = () => {
    if (!form.descricao || !form.dataLimite) return
    addPrazo({
      id: `pz${Date.now()}`,
      processoId: form.processoId,
      descricao: form.descricao,
      dataLimite: new Date(form.dataLimite),
      tipo: form.tipo as Prazo['tipo'],
      responsavelId: form.responsavelId,
      status: 'pendente',
      criadoEm: new Date(),
    })
    setShowModal(false)
    setForm({ processoId: '', descricao: '', dataLimite: '', tipo: 'fatal', responsavelId: 'f1' })
  }

  return (
    <div className="p-4 md:p-6 bg-slate-50 min-h-full">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Prazos</h1>
          <p className="text-slate-500 text-sm mt-0.5">{filtered.length} prazos</p>
        </div>
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 shadow-sm">
          <Plus className="w-4 h-4" /> Novo Prazo
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select value={filterResp} onChange={e => setFilterResp(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="">Todos os responsáveis</option>
          {funcionarios.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
        </select>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="">Todos os status</option>
          <option value="pendente">Pendente</option>
          <option value="cumprido">Cumprido</option>
          <option value="perdido">Perdido</option>
        </select>
      </div>

      <div className="space-y-6">
        {(Object.keys(groups) as (keyof typeof groups)[]).map(groupKey => {
          const items = groups[groupKey]
          if (items.length === 0) return null
          const cfg = groupConfig[groupKey]
          return (
            <div key={groupKey}>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-base">{cfg.icon}</span>
                <h2 className="font-semibold text-slate-800">{cfg.label}</h2>
                <span className="bg-slate-200 text-slate-600 text-xs px-2 py-0.5 rounded-full font-medium">{items.length}</span>
              </div>
              <div className="space-y-2">
                {items.map(prazo => {
                  const processo = processos.find(p => p.id === prazo.processoId)
                  const resp = funcionarios.find(f => f.id === prazo.responsavelId)
                  const diff = prazo.diff
                  return (
                    <div key={prazo.id} className={cn('flex items-center gap-4 p-4 rounded-2xl border bg-white hover:shadow-sm transition-shadow', cfg.rowBg)}>
                      <div className="flex-shrink-0">
                        {prazo.status === 'cumprido' ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                        ) : prazo.status === 'perdido' ? (
                          <AlertTriangle className="w-5 h-5 text-red-600" />
                        ) : (
                          <Clock className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-900 text-sm truncate">{prazo.descricao}</p>
                        {processo && <p className="text-xs text-slate-500 truncate mt-0.5">{processo.titulo} · {processo.numeroCNJ}</p>}
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        {processo && <TribunalBadge tribunal={processo.tribunal} />}
                        <span className={cn('text-xs px-2.5 py-1 rounded-full font-bold text-white', cfg.pillBg)}>
                          {diff < 0 ? `${Math.abs(diff)}d atraso` : diff === 0 ? 'Hoje' : `${diff}d`}
                        </span>
                        <span className="text-xs text-slate-500 hidden md:block">{formatDate(prazo.dataLimite)}</span>
                        {resp && <Avatar funcionario={resp} size="xs" showTooltip />}
                        <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium hidden lg:inline',
                          prazo.tipo === 'fatal' ? 'bg-red-100 text-red-700' :
                          prazo.tipo === 'recomendado' ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-100 text-slate-600'
                        )}>
                          {prazo.tipo}
                        </span>
                        {prazo.status === 'pendente' && (
                          <button
                            onClick={() => updatePrazo(prazo.id, { status: 'cumprido' })}
                            className="text-xs px-2 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                          >
                            Cumprir
                          </button>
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

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h2 className="text-lg font-bold text-slate-900">Novo Prazo</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Processo</label>
                <select value={form.processoId} onChange={e => setForm(f => ({ ...f, processoId: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">Selecionar processo</option>
                  {processos.map(p => <option key={p.id} value={p.id}>{p.titulo}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Descrição *</label>
                <input value={form.descricao} onChange={e => setForm(f => ({ ...f, descricao: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Descreva o prazo" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Data Limite *</label>
                  <input type="date" value={form.dataLimite} onChange={e => setForm(f => ({ ...f, dataLimite: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Tipo</label>
                  <select value={form.tipo} onChange={e => setForm(f => ({ ...f, tipo: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="fatal">Fatal</option>
                    <option value="recomendado">Recomendado</option>
                    <option value="interno">Interno</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Responsável</label>
                <select value={form.responsavelId} onChange={e => setForm(f => ({ ...f, responsavelId: e.target.value }))} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                  {funcionarios.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-3 p-5 border-t border-slate-100">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 border border-slate-200 rounded-xl text-sm hover:bg-slate-50">Cancelar</button>
              <button onClick={handleAdd} className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700">Salvar Prazo</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
