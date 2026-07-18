import { useState, useRef, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Printer, Plus, X, ImagePlus, Send, Lock, Edit3, AlertTriangle, FileText, Users, Clock, History, ListTodo } from 'lucide-react'
import { useProcessoStore } from '../store/processoStore'
import { useEquipeStore } from '../store/equipeStore'
import { TarefaCard } from '../components/processos/TarefaCard'
import { Avatar } from '../components/shared/Avatar'
import { PrazoBadge } from '../components/shared/PrazoBadge'
import { ProgressBar } from '../components/shared/ProgressBar'
import { calcProgress, getEventoTipoInfo, getPrioridadeLabel, getStatusLabel, getPrioridadeColor } from '../utils/calcUtils'
import { formatDate, formatDateTime, formatCurrency, formatFileSize } from '../utils/dateUtils'
import { cn } from '../lib/utils'
import type { MovimentacaoProcessual } from '../types'
import { differenceInDays } from 'date-fns'

type TabType = 'visao' | 'tarefas' | 'movimentacoes' | 'documentos' | 'equipe'
type TarefaFilter = 'todas' | 'abertas' | 'minhas' | 'concluidas'

function CircularProgress({ value }: { value: number }) {
  const r = 36
  const circ = 2 * Math.PI * r
  const offset = circ - (value / 100) * circ
  return (
    <div className="relative w-24 h-24 flex items-center justify-center">
      <svg className="w-24 h-24 -rotate-90" viewBox="0 0 88 88">
        <circle cx="44" cy="44" r={r} stroke="rgba(255,255,255,0.2)" strokeWidth="8" fill="none" />
        <circle cx="44" cy="44" r={r} stroke="white" strokeWidth="8" fill="none"
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          className="transition-all duration-700" />
      </svg>
      <span className="absolute text-lg font-bold text-white">{value}%</span>
    </div>
  )
}

export function ProcessoDetalhe() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { processos, addTarefa, addMovimentacao, updateObservacoes, updateTarefa } = useProcessoStore()
  const { funcionarios, currentUserId } = useEquipeStore()

  const [tab, setTab] = useState<TabType>('visao')
  const [tarefaFilter, setTarefaFilter] = useState<TarefaFilter>('todas')
  const [showNewTarefa, setShowNewTarefa] = useState(false)
  const [newTarefaTitulo, setNewTarefaTitulo] = useState('')
  const [newTarefaResp, setNewTarefaResp] = useState(currentUserId)
  const [editObs, setEditObs] = useState(false)
  const [obsValue, setObsValue] = useState('')
  const [confidencial, setConfidencial] = useState(false)

  // Movimentação form
  const [movTipo, setMovTipo] = useState<MovimentacaoProcessual['tipo']>('despacho')
  const [movData, setMovData] = useState('')
  const [movDescricao, setMovDescricao] = useState('')
  const [movResp, setMovResp] = useState(currentUserId)
  const [movGerouPrazo, setMovGerouPrazo] = useState(false)
  const [movCriarTarefa, setMovCriarTarefa] = useState(false)
  const [movAnexos, setMovAnexos] = useState<string[]>([])

  const movFileRef = useRef<HTMLInputElement>(null)

  const processo = processos.find(p => p.id === id)
  if (!processo) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-slate-500">Processo não encontrado.</p>
          <button onClick={() => navigate('/processos')} className="mt-2 text-blue-600 text-sm hover:underline">← Voltar</button>
        </div>
      </div>
    )
  }

  const equipe = funcionarios.filter(f => processo.equipeIds.includes(f.id))
  const progress = calcProgress(processo.tarefas)
  const movimentacoes = processo.movimentacoes || []

  const nextAudiencia = processo.audiencias.sort((a, b) => a.dataHora.getTime() - b.dataHora.getTime())[0]

  const filteredTarefas = processo.tarefas.filter(t => {
    if (tarefaFilter === 'abertas') return t.status !== 'concluida' && t.status !== 'cancelada'
    if (tarefaFilter === 'minhas') return t.responsavelId === currentUserId
    if (tarefaFilter === 'concluidas') return t.status === 'concluida'
    return true
  })

  const handleAddTarefa = () => {
    if (!newTarefaTitulo.trim()) return
    const now = new Date()
    addTarefa(processo.id, {
      id: `t${Date.now()}`, processoId: processo.id, titulo: newTarefaTitulo,
      responsavelId: newTarefaResp, prioridade: 'media', status: 'pendente',
      comentarios: [], createdAt: now, updatedAt: now,
    })
    setNewTarefaTitulo('')
    setShowNewTarefa(false)
  }

  const handleImageFile = (file: File, setter: (imgs: string[]) => void, current: string[]) => {
    const reader = new FileReader()
    reader.onload = e => setter([...current, e.target?.result as string])
    reader.readAsDataURL(file)
  }

  const handleMovPaste = useCallback((e: React.ClipboardEvent) => {
    for (const item of e.clipboardData.items) {
      if (item.type.startsWith('image/')) {
        e.preventDefault()
        const file = item.getAsFile()
        if (file) handleImageFile(file, setMovAnexos, movAnexos)
      }
    }
  }, [movAnexos])

  const handleRegistrarMovimentacao = () => {
    if (!movDescricao.trim()) return
    const mov: MovimentacaoProcessual = {
      id: `mov${Date.now()}`, processoId: processo.id, tipo: movTipo,
      data: movData ? new Date(movData) : new Date(), descricao: movDescricao,
      responsavelId: movResp, origem: 'manual', anexos: movAnexos,
      gerouPrazo: movGerouPrazo, criadaTarefa: movCriarTarefa,
    }
    addMovimentacao(processo.id, mov)
    if (movCriarTarefa) {
      addTarefa(processo.id, {
        id: `t${Date.now()}`, processoId: processo.id,
        titulo: `Tarefa: ${movDescricao.substring(0, 60)}`,
        responsavelId: movResp, prioridade: 'media', status: 'pendente',
        comentarios: [], createdAt: new Date(), updatedAt: new Date(),
      })
    }
    setMovDescricao(''); setMovAnexos([]); setMovGerouPrazo(false); setMovCriarTarefa(false)
  }

  const tabs = [
    { id: 'visao' as TabType, label: 'Visão Geral', icon: FileText },
    { id: 'tarefas' as TabType, label: 'Tarefas', icon: ListTodo },
    { id: 'movimentacoes' as TabType, label: 'Movimentações', icon: History },
    { id: 'documentos' as TabType, label: 'Documentos', icon: FileText },
    { id: 'equipe' as TabType, label: 'Equipe', icon: Users },
  ]

  const headerBg = processo.tribunal === 'TJSP' ? 'from-blue-700 to-blue-900' :
    processo.tribunal === 'TRT' ? 'from-emerald-700 to-green-900' :
    processo.tribunal === 'TRF' ? 'from-purple-700 to-purple-900' :
    processo.tribunal === 'STJ' ? 'from-orange-600 to-orange-900' : 'from-red-700 to-red-900'

  return (
    <div className="bg-slate-50 min-h-full">
      {/* Back */}
      <div className="no-print px-4 md:px-6 pt-4">
        <button onClick={() => navigate('/processos')} className="flex items-center gap-2 text-slate-500 hover:text-slate-700 text-sm font-medium">
          <ArrowLeft className="w-4 h-4" /> Processos
        </button>
      </div>

      {/* Header */}
      <div className={cn('mx-4 md:mx-6 mt-3 rounded-2xl bg-gradient-to-br text-white overflow-hidden shadow-lg', headerBg)}>
        <div className="p-5 md:p-6">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left */}
            <div className="flex-1 min-w-0">
              <p className="text-white/60 text-xs font-mono tracking-wider">{processo.numeroCNJ}</p>
              <h1 className="text-xl md:text-2xl font-bold mt-1 leading-tight">{processo.titulo}</h1>
              <p className="text-white/75 text-sm mt-1">{processo.cliente}</p>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <span className="bg-white/20 px-2.5 py-1 rounded-full text-xs font-semibold">{processo.tribunal}</span>
                <span className="bg-white/20 px-2.5 py-1 rounded-full text-xs">{getStatusLabel(processo.status)}</span>
                <span className="bg-white/20 px-2.5 py-1 rounded-full text-xs">{getPrioridadeLabel(processo.prioridade)}</span>
                {processo.prazoFatal && <PrazoBadge date={processo.prazoFatal} />}
              </div>
            </div>

            {/* Center: circular progress */}
            <div className="flex items-center justify-center lg:justify-start">
              <CircularProgress value={progress} />
            </div>

            {/* Right: 4 key data pills */}
            <div className="grid grid-cols-2 gap-3 lg:w-64">
              {[
                { label: 'Próximo Prazo', value: processo.prazoFatal ? formatDate(processo.prazoFatal) : '—' },
                { label: 'Próx. Audiência', value: nextAudiencia ? formatDate(nextAudiencia.dataHora) : '—' },
                { label: 'Valor da Causa', value: formatCurrency(processo.valorCausa) },
                { label: 'Status', value: getStatusLabel(processo.status) },
              ].map(item => (
                <div key={item.label} className="bg-white/15 rounded-xl p-3">
                  <p className="text-white/60 text-xs">{item.label}</p>
                  <p className="text-white font-semibold text-sm mt-0.5 truncate">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-end gap-2 px-5 pb-4 no-print">
          <button onClick={() => window.print()} className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-xl text-xs font-medium transition-colors">
            <Printer className="w-3.5 h-3.5" /> Imprimir
          </button>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-xl text-xs font-medium transition-colors">
            <Edit3 className="w-3.5 h-3.5" /> Editar
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mx-4 md:mx-6 mt-4 no-print">
        <div className="flex gap-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-1.5 overflow-x-auto">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap',
                tab === t.id ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
              )}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mx-4 md:mx-6 mt-4 pb-8">
        {/* ── VISÃO GERAL ── */}
        {tab === 'visao' && (
          <div className="grid lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 space-y-4">
              {/* Dados do processo */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                <h2 className="font-semibold text-slate-900 mb-4">Dados do Processo</h2>
                <div className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm">
                  {[
                    { label: 'Vara', value: processo.vara },
                    { label: 'Tribunal', value: processo.tribunal },
                    { label: 'Valor da Causa', value: formatCurrency(processo.valorCausa) },
                    { label: 'Fase Processual', value: processo.faseAtual },
                    { label: 'Juiz', value: processo.juiz },
                    { label: 'Parte Adversa', value: processo.parteAdversa },
                    { label: 'Adv. Contrário', value: processo.advogadoAdverso },
                    { label: 'Cliente', value: processo.cliente },
                    { label: 'Área Jurídica', value: processo.areaJuridica || processo.tipoAcao.split(' - ')[0] },
                    { label: 'Segredo de Justiça', value: processo.segredoJustica ? 'Sim' : 'Não' },
                    { label: 'Distribuição', value: formatDate(processo.dataDistribuicao) },
                    { label: 'Honorários Prev.', value: processo.honorariosPrevisto ? formatCurrency(processo.honorariosPrevisto) : '—' },
                  ].map(row => (
                    <div key={row.label}>
                      <p className="text-xs text-slate-400 font-medium">{row.label}</p>
                      <p className="text-slate-900 font-medium mt-0.5 truncate">{row.value || '—'}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prazo fatal + próxima audiência side by side */}
              <div className="grid md:grid-cols-2 gap-4">
                {processo.prazoFatal && (() => {
                  const diff = differenceInDays(processo.prazoFatal, new Date())
                  const urgent = diff <= 3
                  return (
                    <div className={cn('rounded-2xl border p-5', urgent ? 'bg-red-50 border-red-200' : 'bg-white border-slate-100 shadow-sm')}>
                      <div className="flex items-center gap-2 mb-3">
                        <AlertTriangle className={cn('w-5 h-5', urgent ? 'text-red-500' : 'text-slate-400')} />
                        <span className="font-semibold text-sm text-slate-900">Prazo Fatal</span>
                      </div>
                      <p className={cn('text-2xl font-bold', urgent ? 'text-red-700' : 'text-slate-900')}>{formatDate(processo.prazoFatal)}</p>
                      <PrazoBadge date={processo.prazoFatal} className="mt-2" />
                    </div>
                  )
                })()}

                {nextAudiencia && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="w-5 h-5 text-emerald-500" />
                      <span className="font-semibold text-sm text-slate-900">Próxima Audiência</span>
                    </div>
                    <p className="text-2xl font-bold text-emerald-700">{formatDateTime(nextAudiencia.dataHora)}</p>
                    <p className="text-xs text-emerald-600 mt-1">{nextAudiencia.tipo} · {nextAudiencia.local}</p>
                  </div>
                )}
              </div>

              {/* Observações estratégicas */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <h2 className="font-semibold text-slate-900">Observações Estratégicas</h2>
                    {confidencial && (
                      <span className="flex items-center gap-1 bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded-full font-medium">
                        <Lock className="w-3 h-3" /> Confidencial
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setConfidencial(!confidencial)} className={cn('text-xs px-2 py-1 rounded-lg transition-colors', confidencial ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-500 hover:bg-slate-200')}>
                      {confidencial ? '🔒 Confidencial' : '🔓 Público'}
                    </button>
                    <button
                      onClick={() => {
                        if (!editObs) setObsValue(processo.observacoesEstrategicas || '')
                        else updateObservacoes(processo.id, obsValue)
                        setEditObs(!editObs)
                      }}
                      className="text-xs text-blue-600 hover:text-blue-700 font-medium px-2 py-1 rounded-lg hover:bg-blue-50"
                    >
                      {editObs ? 'Salvar' : 'Editar'}
                    </button>
                  </div>
                </div>
                {editObs ? (
                  <textarea
                    value={obsValue}
                    onChange={e => setObsValue(e.target.value)}
                    rows={4}
                    className="w-full text-sm border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                ) : (
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {processo.observacoesEstrategicas || <span className="text-slate-400 italic">Nenhuma observação estratégica registrada.</span>}
                  </p>
                )}
              </div>
            </div>

            {/* Right column */}
            <div className="space-y-4">
              {/* Progress */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                <h2 className="font-semibold text-slate-900 mb-3">Progresso</h2>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-blue-600">{progress}%</span>
                  <span className="text-sm text-slate-500">concluído</span>
                </div>
                <ProgressBar value={progress} color="bg-blue-500" className="mb-2" />
                <p className="text-xs text-slate-400">
                  {processo.tarefas.filter(t => t.status === 'concluida').length} de {processo.tarefas.length} tarefas
                </p>
              </div>

              {/* Audiências */}
              {processo.audiencias.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <h2 className="font-semibold text-slate-900 mb-3">Audiências</h2>
                  <div className="space-y-3">
                    {processo.audiencias.map(a => {
                      const resp = funcionarios.find(f => f.id === a.responsavelId)
                      return (
                        <div key={a.id} className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
                          <p className="font-medium text-sm text-emerald-900">{a.tipo}</p>
                          <p className="text-xs text-emerald-700 mt-0.5">{formatDateTime(a.dataHora)}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{a.local}</p>
                          {resp && <div className="flex items-center gap-1.5 mt-2"><Avatar funcionario={resp} size="xs" /><span className="text-xs text-slate-500">{resp.nome.split(' ')[0]}</span></div>}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Documentos quick */}
              {processo.documentos.length > 0 && (
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <h2 className="font-semibold text-slate-900 mb-3">Documentos ({processo.documentos.length})</h2>
                  <div className="space-y-2">
                    {processo.documentos.map(doc => (
                      <div key={doc.id} className="flex items-center gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="text-base">📄</span>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-slate-800 truncate">{doc.nome}</p>
                          <p className="text-xs text-slate-400">{formatFileSize(doc.tamanho)}</p>
                        </div>
                        <span className={cn('text-xs px-1.5 py-0.5 rounded-full font-medium flex-shrink-0',
                          doc.status === 'juntado' ? 'bg-green-100 text-green-700' :
                          doc.status === 'rascunho' ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-100 text-slate-600'
                        )}>
                          {doc.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── TAREFAS ── */}
        {tab === 'tarefas' && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex gap-1 bg-slate-100 rounded-xl p-1">
                  {([
                    { id: 'todas', label: 'Todas' },
                    { id: 'abertas', label: 'Abertas' },
                    { id: 'minhas', label: 'Minhas' },
                    { id: 'concluidas', label: 'Concluídas' },
                  ] as { id: TarefaFilter; label: string }[]).map(f => (
                    <button key={f.id} onClick={() => setTarefaFilter(f.id)} className={cn('px-3 py-1.5 rounded-lg text-xs font-medium transition-colors', tarefaFilter === f.id ? 'bg-white shadow text-slate-900' : 'text-slate-600')}>
                      {f.label}
                    </button>
                  ))}
                </div>
                <span className="text-xs text-slate-500">{processo.tarefas.filter(t => t.status === 'concluida').length}/{processo.tarefas.length} concluídas</span>
              </div>
              <ProgressBar value={progress} color="bg-blue-500" showLabel />
            </div>

            {/* Task table header */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="grid grid-cols-12 gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-600">
                <div className="col-span-1">✓</div>
                <div className="col-span-4">Tarefa</div>
                <div className="col-span-2 hidden md:block">Responsável</div>
                <div className="col-span-2">Prazo</div>
                <div className="col-span-1 hidden lg:block">Prioridade</div>
                <div className="col-span-2">Status</div>
              </div>
              <div className="divide-y divide-slate-100">
                {filteredTarefas.map(t => {
                  const resp = funcionarios.find(f => f.id === t.responsavelId)
                  const diff = t.prazo ? differenceInDays(t.prazo, new Date()) : null
                  const rowBg = t.status === 'concluida' ? 'bg-slate-50' :
                    diff !== null && diff < 0 ? 'bg-red-50' :
                    diff !== null && diff === 0 ? 'bg-orange-50' : 'bg-white'
                  return (
                    <div key={t.id} className={cn('grid grid-cols-12 gap-2 px-4 py-3 items-center', rowBg)}>
                      <div className="col-span-1">
                        <input type="checkbox" checked={t.status === 'concluida'} onChange={() => updateTarefa(processo.id, t.id, { status: t.status === 'concluida' ? 'pendente' : 'concluida' })} className="w-4 h-4 rounded text-blue-600 cursor-pointer" />
                      </div>
                      <div className="col-span-4">
                        <p className={cn('text-sm font-medium text-slate-900', t.status === 'concluida' && 'line-through text-slate-400')}>{t.titulo}</p>
                        {t.descricao && <p className="text-xs text-slate-400 truncate mt-0.5">{t.descricao}</p>}
                      </div>
                      <div className="col-span-2 hidden md:flex items-center gap-1.5">
                        {resp && <><Avatar funcionario={resp} size="xs" /><span className="text-xs text-slate-600 truncate">{resp.nome.split(' ')[0]}</span></>}
                      </div>
                      <div className="col-span-2">
                        <PrazoBadge date={t.prazo} />
                      </div>
                      <div className="col-span-1 hidden lg:flex items-center gap-1">
                        <div className={cn('w-2 h-2 rounded-full', getPrioridadeColor(t.prioridade))} />
                        <span className="text-xs text-slate-500">{getPrioridadeLabel(t.prioridade)}</span>
                      </div>
                      <div className="col-span-2">
                        <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium',
                          t.status === 'pendente' ? 'bg-slate-100 text-slate-600' :
                          t.status === 'em_andamento' ? 'bg-blue-100 text-blue-700' :
                          t.status === 'concluida' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        )}>
                          {getStatusLabel(t.status)}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Expandable comment cards */}
            <div className="space-y-2">
              {filteredTarefas.map(t => <TarefaCard key={t.id} tarefa={t} processoId={processo.id} />)}
            </div>

            {showNewTarefa ? (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 space-y-3">
                <input autoFocus value={newTarefaTitulo} onChange={e => setNewTarefaTitulo(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') handleAddTarefa(); if (e.key === 'Escape') setShowNewTarefa(false) }} placeholder="Título da tarefa" className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <div className="flex gap-2">
                  <select value={newTarefaResp} onChange={e => setNewTarefaResp(e.target.value)} className="border border-slate-200 rounded-xl px-2 py-1.5 text-sm flex-1 focus:outline-none focus:ring-1 focus:ring-blue-500">
                    {funcionarios.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
                  </select>
                  <button onClick={handleAddTarefa} className="px-4 py-1.5 bg-blue-600 text-white rounded-xl text-sm hover:bg-blue-700 font-medium">Adicionar</button>
                  <button onClick={() => setShowNewTarefa(false)} className="px-3 py-1.5 border border-slate-200 rounded-xl text-sm hover:bg-slate-50">Cancelar</button>
                </div>
              </div>
            ) : (
              <button onClick={() => setShowNewTarefa(true)} className="w-full flex items-center gap-2 p-4 bg-white border-2 border-dashed border-slate-200 rounded-2xl text-sm text-slate-400 hover:border-blue-400 hover:text-blue-500 transition-colors font-medium">
                <Plus className="w-4 h-4" /> Adicionar tarefa
              </button>
            )}

            {/* Per-person summary */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h3 className="font-semibold text-slate-900 mb-4 text-sm">Resumo por Responsável</h3>
              <div className="grid md:grid-cols-2 gap-3">
                {equipe.map(f => {
                  const minhas = processo.tarefas.filter(t => t.responsavelId === f.id)
                  const concluidas = minhas.filter(t => t.status === 'concluida').length
                  const urgentes = minhas.filter(t => t.prazo && differenceInDays(t.prazo, new Date()) <= 1 && t.status !== 'concluida').length
                  const prod = minhas.length > 0 ? Math.round((concluidas / minhas.length) * 100) : 0
                  return (
                    <div key={f.id} className="flex items-start gap-3 p-3.5 bg-slate-50 rounded-xl border border-slate-100">
                      <Avatar funcionario={f} size="sm" />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-slate-900 text-sm truncate">{f.nome.split(' ').slice(0, 2).join(' ')}</p>
                        <div className="flex gap-3 mt-1 text-xs text-slate-500">
                          <span className="text-green-600 font-medium">{concluidas} concluídas</span>
                          {urgentes > 0 && <span className="text-red-600 font-medium">{urgentes} urgentes</span>}
                          <span>{minhas.length - concluidas} pendentes</span>
                        </div>
                        <div className="mt-1.5">
                          <ProgressBar value={prod} showLabel className="w-full" color="bg-blue-500" />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── MOVIMENTAÇÕES ── */}
        {tab === 'movimentacoes' && (
          <div className="grid lg:grid-cols-3 gap-4">
            {/* Form */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 lg:sticky lg:top-4 h-fit">
              <h2 className="font-semibold text-slate-900 mb-4">Registrar Movimentação</h2>
              <div className="space-y-3" onPaste={handleMovPaste}>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">Tipo</label>
                  <select value={movTipo} onChange={e => setMovTipo(e.target.value as MovimentacaoProcessual['tipo'])} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <option value="despacho">Despacho</option>
                    <option value="decisao">Decisão</option>
                    <option value="sentenca">Sentença</option>
                    <option value="acordao">Acórdão</option>
                    <option value="peticao">Petição</option>
                    <option value="audiencia">Audiência</option>
                    <option value="outro">Outro</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">Data</label>
                  <input type="date" value={movData} onChange={e => setMovData(e.target.value)} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">Responsável</label>
                  <select value={movResp} onChange={e => setMovResp(e.target.value)} className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {funcionarios.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1.5">Descrição</label>
                  <textarea value={movDescricao} onChange={e => setMovDescricao(e.target.value)} rows={3} placeholder="Descreva a movimentação... (Ctrl+V para colar print)" className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                </div>

                {movAnexos.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {movAnexos.map((img, i) => (
                      <div key={i} className="relative">
                        <img src={img} alt="" className="w-16 h-16 object-cover rounded-lg border" />
                        <button onClick={() => setMovAnexos(prev => prev.filter((_, j) => j !== i))} className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center">
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                    <input type="checkbox" checked={movGerouPrazo} onChange={e => setMovGerouPrazo(e.target.checked)} className="rounded" />
                    Gerou prazo?
                  </label>
                  <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                    <input type="checkbox" checked={movCriarTarefa} onChange={e => setMovCriarTarefa(e.target.checked)} className="rounded" />
                    Criar tarefa
                  </label>
                </div>

                <div className="flex gap-2">
                  <button type="button" onClick={() => movFileRef.current?.click()} className="flex items-center gap-1 px-3 py-2 border border-slate-200 rounded-xl text-xs text-slate-600 hover:bg-slate-50">
                    <ImagePlus className="w-3.5 h-3.5" /> Anexar
                  </button>
                  <button onClick={handleRegistrarMovimentacao} className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700">
                    <Send className="w-3.5 h-3.5" /> Registrar
                  </button>
                </div>
              </div>
              <input ref={movFileRef} type="file" accept="image/*,application/pdf" className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) handleImageFile(f, setMovAnexos, movAnexos); e.target.value = '' }} />
            </div>

            {/* Timeline */}
            <div className="lg:col-span-2">
              {movimentacoes.length === 0 && processo.eventos.length === 0 && (
                <div className="bg-white rounded-2xl border border-slate-100 p-12 text-center text-slate-400">
                  Nenhuma movimentação registrada. Use o formulário ao lado.
                </div>
              )}
              <div className="space-y-4">
                {movimentacoes.map(mov => {
                  const resp = funcionarios.find(f => f.id === mov.responsavelId)
                  const tipoColors: Record<string, string> = { despacho: 'bg-blue-500', decisao: 'bg-purple-500', sentenca: 'bg-red-500', acordao: 'bg-orange-500', peticao: 'bg-teal-500', audiencia: 'bg-green-500', outro: 'bg-slate-400' }
                  return (
                    <div key={mov.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={cn('w-3 h-3 rounded-full flex-shrink-0 mt-1', tipoColors[mov.tipo] || 'bg-slate-400')} />
                        <div className="w-px bg-slate-200 flex-1 mt-1" />
                      </div>
                      <div className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className={cn('text-xs px-2 py-0.5 rounded-full text-white font-medium', tipoColors[mov.tipo] || 'bg-slate-400')}>
                              {mov.tipo.charAt(0).toUpperCase() + mov.tipo.slice(1)}
                            </span>
                            {mov.gerouPrazo && <span className="ml-1 text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">Gerou prazo</span>}
                            {mov.criadaTarefa && <span className="ml-1 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">Tarefa criada</span>}
                          </div>
                          <span className="text-xs text-slate-400 whitespace-nowrap">{formatDateTime(mov.data)}</span>
                        </div>
                        <p className="text-sm text-slate-700 mt-2">{mov.descricao}</p>
                        {resp && <div className="flex items-center gap-1.5 mt-2"><Avatar funcionario={resp} size="xs" /><span className="text-xs text-slate-500">{resp.nome}</span></div>}
                        {mov.anexos.length > 0 && (
                          <div className="flex gap-2 mt-3">
                            {mov.anexos.map((img, i) => <img key={i} src={img} alt="" className="w-20 h-20 object-cover rounded-lg border cursor-pointer" onClick={() => window.open(img, '_blank')} />)}
                          </div>
                        )}
                        <div className="flex items-center gap-1 mt-2 text-xs text-slate-400">
                          <span className="capitalize">{mov.origem}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}

                {/* Also show legacy eventos */}
                {processo.eventos.map(evento => {
                  const resp = funcionarios.find(f => f.id === evento.responsavelId)
                  const tipoInfo = getEventoTipoInfo(evento.tipo)
                  return (
                    <div key={evento.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={cn('w-3 h-3 rounded-full flex-shrink-0 mt-1', tipoInfo.color)} />
                        <div className="w-px bg-slate-200 flex-1 mt-1" />
                      </div>
                      <div className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-2">
                        <div className="flex items-start justify-between gap-2">
                          <span className={cn('text-xs px-2 py-0.5 rounded-full text-white font-medium', tipoInfo.color)}>{tipoInfo.label}</span>
                          <span className="text-xs text-slate-400">{formatDateTime(evento.createdAt)}</span>
                        </div>
                        <p className="font-semibold text-slate-900 text-sm mt-2">{evento.titulo}</p>
                        <p className="text-sm text-slate-600 mt-0.5">{evento.descricao}</p>
                        {resp && <div className="flex items-center gap-1.5 mt-2"><Avatar funcionario={resp} size="xs" /><span className="text-xs text-slate-500">{resp.nome}</span></div>}
                        {evento.imagens.length > 0 && (
                          <div className="flex gap-2 mt-3">
                            {evento.imagens.map((img, i) => <img key={i} src={img} alt="" className="w-20 h-20 object-cover rounded-lg border cursor-pointer" onClick={() => window.open(img, '_blank')} />)}
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {/* ── DOCUMENTOS ── */}
        {tab === 'documentos' && (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h2 className="font-semibold text-slate-900">Documentos do Processo</h2>
              <button className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white rounded-xl text-sm hover:bg-blue-700">
                <Plus className="w-4 h-4" /> Upload
              </button>
            </div>
            {processo.documentos.length === 0 ? (
              <div className="p-12 text-center text-slate-400">Nenhum documento anexado.</div>
            ) : (
              <table className="w-full text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left px-5 py-3 font-semibold text-slate-600">Nome</th>
                    <th className="text-left px-4 py-3 font-semibold text-slate-600 hidden md:table-cell">Data</th>
                    <th className="text-left px-4 py-3 font-semibold text-slate-600 hidden lg:table-cell">Tamanho</th>
                    <th className="text-left px-4 py-3 font-semibold text-slate-600">Status</th>
                    <th className="text-right px-4 py-3 font-semibold text-slate-600">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {processo.documentos.map(doc => (
                    <tr key={doc.id} className="hover:bg-slate-50">
                      <td className="px-5 py-3.5 font-medium text-slate-900 truncate max-w-xs">{doc.nome}</td>
                      <td className="px-4 py-3.5 text-slate-500 text-xs hidden md:table-cell">{formatDate(doc.createdAt)}</td>
                      <td className="px-4 py-3.5 text-slate-500 text-xs hidden lg:table-cell">{formatFileSize(doc.tamanho)}</td>
                      <td className="px-4 py-3.5">
                        <span className={cn('text-xs px-2.5 py-1 rounded-full font-medium',
                          doc.status === 'juntado' ? 'bg-green-100 text-green-700' :
                          doc.status === 'rascunho' ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-100 text-slate-600'
                        )}>
                          {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button className="text-xs text-blue-600 hover:text-blue-700 mr-3">Ver</button>
                        <button className="text-xs text-slate-500 hover:text-slate-700">Baixar</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* ── EQUIPE ── */}
        {tab === 'equipe' && (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {equipe.map(f => {
              const tarefas = processo.tarefas.filter(t => t.responsavelId === f.id)
              const concluidas = tarefas.filter(t => t.status === 'concluida').length
              const urgentes = tarefas.filter(t => t.prazo && differenceInDays(t.prazo, new Date()) <= 1 && t.status !== 'concluida').length
              const pendentes = tarefas.filter(t => t.status !== 'concluida' && t.status !== 'cancelada').length
              const prod = tarefas.length > 0 ? Math.round((concluidas / tarefas.length) * 100) : 0
              return (
                <div key={f.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <Avatar funcionario={f} size="md" />
                    <div>
                      <p className="font-bold text-slate-900">{f.nome}</p>
                      <p className="text-xs text-slate-500">{f.cargo}{f.oab ? ` · ${f.oab}` : ''}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {[
                      { label: 'Concluídas', value: concluidas, color: 'text-green-600 bg-green-50' },
                      { label: 'Urgentes', value: urgentes, color: 'text-red-600 bg-red-50' },
                      { label: 'Pendentes', value: pendentes, color: 'text-blue-600 bg-blue-50' },
                    ].map(m => (
                      <div key={m.label} className={cn('rounded-xl p-2 text-center', m.color)}>
                        <p className="text-lg font-bold">{m.value}</p>
                        <p className="text-xs">{m.label}</p>
                      </div>
                    ))}
                  </div>
                  <div>
                    <div className="flex justify-between text-xs text-slate-500 mb-1">
                      <span>Produtividade</span><span className="font-semibold">{prod}%</span>
                    </div>
                    <ProgressBar value={prod} color={prod >= 70 ? 'bg-green-500' : prod >= 40 ? 'bg-yellow-500' : 'bg-red-500'} />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
