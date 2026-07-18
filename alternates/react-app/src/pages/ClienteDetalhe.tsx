import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  ChevronLeft, Zap, Edit3, CheckSquare, Phone, Mail, MessageCircle,
  Plus, Upload, Video, MapPin, Clock, AlertCircle, CheckCircle2,
  FileText, DollarSign, X,
} from 'lucide-react'
import { cn } from '../lib/utils'
import { useClienteStore } from '../store/clienteStore'
import { useEquipeStore } from '../store/equipeStore'
import { useProcessoStore } from '../store/processoStore'
import { usePrazoStore } from '../store/prazoStore'
import { Avatar } from '../components/shared/Avatar'
import { formatDate, formatDateTime, formatCurrency } from '../utils/dateUtils'
import type { Cliente, Atendimento, Reuniao, DocumentoCliente, TarefaCliente, LancamentoCliente, Processo, Prazo, Tarefa } from '../types'

const STATUS_LABELS: Record<Cliente['status'], string> = {
  novo_contato: 'Novo Contato',
  aguardando_assistente: 'Aguardando Assistente',
  reuniao_agendada: 'Reunião Agendada',
  documentacao_pendente: 'Documentação Pendente',
  em_atendimento: 'Em Atendimento',
  proposta_enviada: 'Proposta Enviada',
  contrato_assinado: 'Contrato Assinado',
  ativo: 'Cliente Ativo',
  inativo: 'Inativo',
}

const STATUS_COLORS: Record<Cliente['status'], string> = {
  novo_contato: 'bg-blue-100 text-blue-700',
  aguardando_assistente: 'bg-yellow-100 text-yellow-700',
  reuniao_agendada: 'bg-purple-100 text-purple-700',
  documentacao_pendente: 'bg-orange-100 text-orange-700',
  em_atendimento: 'bg-cyan-100 text-cyan-700',
  proposta_enviada: 'bg-indigo-100 text-indigo-700',
  contrato_assinado: 'bg-teal-100 text-teal-700',
  ativo: 'bg-green-100 text-green-700',
  inativo: 'bg-slate-100 text-slate-600',
}

const TABS = ['Dados Gerais', 'Atendimento', 'Documentos', 'Reuniões', 'Tarefas', 'Financeiro', 'Processos']

const TIPO_ATENDIMENTO_COLORS: Record<string, string> = {
  ligacao: 'bg-blue-400',
  whatsapp: 'bg-green-400',
  email: 'bg-purple-400',
  presencial: 'bg-orange-400',
  videoconferencia: 'bg-cyan-400',
}

const TIPO_ATENDIMENTO_LABELS: Record<string, string> = {
  ligacao: 'Ligação',
  whatsapp: 'WhatsApp',
  email: 'E-mail',
  presencial: 'Presencial',
  videoconferencia: 'Videoconferência',
}

const labelClass = 'block text-xs font-medium text-slate-500 mb-1'
const inputClass = 'w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white'

function getInitials(nome: string) {
  return nome.split(' ').filter(Boolean).slice(0, 2).map(n => n[0]).join('').toUpperCase()
}

function getClienteColor(id: string) {
  const colors = ['bg-blue-500', 'bg-purple-500', 'bg-green-500', 'bg-orange-500', 'bg-pink-500', 'bg-teal-500']
  let hash = 0
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) % colors.length
  return colors[hash]
}

// ──────────────── Converter em Processo Modal ────────────────
interface ConvertModalProps {
  cliente: Cliente
  onClose: () => void
}

function ConvertModal({ cliente, onClose }: ConvertModalProps) {
  const { funcionarios } = useEquipeStore()
  const { addProcesso } = useProcessoStore()
  const { addPrazo } = usePrazoStore()
  const { converterEmProcesso, updateCliente } = useClienteStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    titulo: '', numeroCNJ: '', tipoAcao: '',
    tribunal: 'TJSP' as Processo['tribunal'], vara: '',
    valorCausa: '', responsavelId: '',
  })

  function handleSubmit() {
    if (!form.titulo || !form.numeroCNJ || !form.tipoAcao) return
    const now = new Date()
    const newId = `p_${Date.now()}`
    const d = (days: number) => { const dt = new Date(); dt.setDate(dt.getDate() + days); return dt }

    const tarefas: Tarefa[] = [
      { id: `t_${Date.now()}_1`, processoId: newId, titulo: 'Protocolar petição inicial', prioridade: 'alta', status: 'pendente', responsavelId: form.responsavelId || 'f1', prazo: d(30), comentarios: [], createdAt: now, updatedAt: now },
      { id: `t_${Date.now()}_2`, processoId: newId, titulo: 'Aguardar citação', prioridade: 'media', status: 'pendente', responsavelId: form.responsavelId || 'f1', prazo: d(45), comentarios: [], createdAt: now, updatedAt: now },
      { id: `t_${Date.now()}_3`, processoId: newId, titulo: 'Notificar cliente sobre andamento', prioridade: 'baixa', status: 'pendente', responsavelId: form.responsavelId || 'f1', prazo: d(15), comentarios: [], createdAt: now, updatedAt: now },
    ]

    const processo: Processo = {
      id: newId,
      numeroCNJ: form.numeroCNJ,
      titulo: form.titulo,
      cliente: cliente.nome,
      clienteId: cliente.id,
      tipoAcao: form.tipoAcao,
      tribunal: form.tribunal,
      vara: form.vara || '',
      juiz: '',
      parteAdversa: '',
      advogadoAdverso: '',
      valorCausa: parseFloat(form.valorCausa) || 0,
      dataDistribuicao: now,
      faseAtual: 'Inicial',
      status: 'entrada',
      prioridade: 'media',
      responsavelId: form.responsavelId || 'f1',
      equipeIds: form.responsavelId ? [form.responsavelId] : ['f1'],
      tarefas,
      audiencias: [],
      documentos: [],
      eventos: [],
      movimentacoes: [],
      createdAt: now,
      updatedAt: now,
    }

    addProcesso(processo)

    const prazo: Prazo = {
      id: `pz_${Date.now()}`,
      processoId: newId,
      descricao: 'Prazo inicial - análise e estratégia',
      dataLimite: d(30),
      tipo: 'recomendado',
      responsavelId: form.responsavelId || 'f1',
      status: 'pendente',
      criadoEm: now,
    }
    addPrazo(prazo)
    converterEmProcesso(cliente.id, newId)
    updateCliente(cliente.id, { status: 'ativo' })
    onClose()
    navigate(`/processos/${newId}`)
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2"><Zap className="w-5 h-5 text-blue-600" />Converter em Processo</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-100 rounded-lg"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className={labelClass}>Título do processo *</label>
            <input value={form.titulo} onChange={e => setForm(f => ({ ...f, titulo: e.target.value }))} className={inputClass} placeholder="Ex: Ação de Indenização por Danos" />
          </div>
          <div>
            <label className={labelClass}>Número CNJ *</label>
            <input value={form.numeroCNJ} onChange={e => setForm(f => ({ ...f, numeroCNJ: e.target.value }))} className={inputClass} placeholder="0000000-00.0000.0.00.0000" />
          </div>
          <div>
            <label className={labelClass}>Tipo de ação *</label>
            <input value={form.tipoAcao} onChange={e => setForm(f => ({ ...f, tipoAcao: e.target.value }))} className={inputClass} placeholder="Ex: Ação Civil Ordinária" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Tribunal</label>
              <select value={form.tribunal} onChange={e => setForm(f => ({ ...f, tribunal: e.target.value as Processo['tribunal'] }))} className={inputClass}>
                {['TJSP', 'TRT', 'TRF', 'STJ', 'STF'].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass}>Vara</label>
              <input value={form.vara} onChange={e => setForm(f => ({ ...f, vara: e.target.value }))} className={inputClass} placeholder="Ex: 1ª Vara Cível" />
            </div>
          </div>
          <div>
            <label className={labelClass}>Valor da causa</label>
            <input type="number" value={form.valorCausa} onChange={e => setForm(f => ({ ...f, valorCausa: e.target.value }))} className={inputClass} placeholder="0.00" />
          </div>
          <div>
            <label className={labelClass}>Responsável</label>
            <select value={form.responsavelId} onChange={e => setForm(f => ({ ...f, responsavelId: e.target.value }))} className={inputClass}>
              <option value="">Selecione</option>
              {funcionarios.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 px-6 pb-6 justify-end">
          <button onClick={onClose} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl">Cancelar</button>
          <button onClick={handleSubmit} className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700">
            <Zap className="w-4 h-4" /> Converter
          </button>
        </div>
      </div>
    </div>
  )
}

// ──────────────── Main page ────────────────
export function ClienteDetalhe() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { clientes, toggleChecklist, addAtendimento, addReuniao, addDocumentoCliente, addTarefaCliente, updateTarefaCliente, addLancamentoCliente, updateLancamentoCliente } = useClienteStore()
  const { funcionarios, currentUserId } = useEquipeStore()
  const { processos } = useProcessoStore()

  const cliente = clientes.find(c => c.id === id)
  const [activeTab, setActiveTab] = useState(0)
  const [checklistOpen, setChecklistOpen] = useState(true)
  const [showConvert, setShowConvert] = useState(false)

  // Atendimento form
  const [atForm, setAtForm] = useState({ tipo: 'whatsapp' as Atendimento['tipo'], data: new Date().toISOString().split('T')[0], descricao: '', proximoContato: '', responsavelId: '' })
  // Reuniao modal
  const [showReuniaoModal, setShowReuniaoModal] = useState(false)
  const [rForm, setRForm] = useState({ titulo: '', data: '', hora: '', duracao: '', local: '', modalidade: 'presencial' as Reuniao['modalidade'], linkVideo: '', responsavelId: '', notas: '' })
  // Tarefa form
  const [showTarefaForm, setShowTarefaForm] = useState(false)
  const [tForm, setTForm] = useState({ titulo: '', responsavelId: '', prazo: '', prioridade: 'media' as TarefaCliente['prioridade'] })
  // Lancamento modal
  const [showLancModal, setShowLancModal] = useState(false)
  const [lForm, setLForm] = useState({ tipo: 'honorario' as LancamentoCliente['tipo'], descricao: '', valor: '', vencimento: '' })

  if (!cliente) {
    return (
      <div className="p-8 text-center text-slate-500">
        <p>Cliente não encontrado.</p>
        <button onClick={() => navigate('/clientes')} className="mt-4 text-blue-600 hover:underline">← Voltar para Clientes</button>
      </div>
    )
  }

  const c: Cliente = cliente
  const resp = funcionarios.find(f => f.id === c.responsavelId)
  const initials = getInitials(c.nome)
  const bgColor = getClienteColor(c.id)
  const checklistDone = c.checklist.filter(i => i.concluido).length
  const checklistTotal = c.checklist.length
  const linkedProcessos = processos.filter(p => c.processosIds.includes(p.id))

  // Financial calcs
  const aReceber = c.lancamentos.filter(l => l.tipo === 'honorario' && l.status === 'pendente').reduce((s, l) => s + l.valor, 0)
  const recebido = c.lancamentos.filter(l => l.tipo === 'honorario' && l.status === 'pago').reduce((s, l) => s + l.valor, 0)
  const despesas = c.lancamentos.filter(l => l.tipo === 'despesa').reduce((s, l) => s + l.valor, 0)

  function handleAddAtendimento() {
    if (!atForm.descricao) return
    const a: Atendimento = {
      id: `at_${Date.now()}`,
      clienteId: c.id,
      data: new Date(atForm.data),
      tipo: atForm.tipo,
      descricao: atForm.descricao,
      responsavelId: atForm.responsavelId || currentUserId,
      proximoContato: atForm.proximoContato ? new Date(atForm.proximoContato) : undefined,
    }
    addAtendimento(c.id, a)
    setAtForm({ tipo: 'whatsapp', data: new Date().toISOString().split('T')[0], descricao: '', proximoContato: '', responsavelId: '' })
  }

  function handleAddReuniao() {
    if (!rForm.titulo || !rForm.data) return
    const [ano, mes, dia] = rForm.data.split('-').map(Number)
    const [h, m] = rForm.hora ? rForm.hora.split(':').map(Number) : [9, 0]
    const data = new Date(ano, mes - 1, dia, h, m)
    const r: Reuniao = {
      id: `r_${Date.now()}`,
      clienteId: c.id,
      titulo: rForm.titulo,
      data,
      duracao: rForm.duracao ? parseInt(rForm.duracao) : undefined,
      local: rForm.local || undefined,
      modalidade: rForm.modalidade,
      linkVideo: rForm.modalidade === 'videoconferencia' ? rForm.linkVideo || undefined : undefined,
      responsavelId: rForm.responsavelId || currentUserId,
      status: 'agendada',
      notas: rForm.notas || undefined,
    }
    addReuniao(c.id, r)
    setShowReuniaoModal(false)
    setRForm({ titulo: '', data: '', hora: '', duracao: '', local: '', modalidade: 'presencial', linkVideo: '', responsavelId: '', notas: '' })
  }

  function handleAddTarefa() {
    if (!tForm.titulo) return
    const t: TarefaCliente = {
      id: `tc_${Date.now()}`,
      clienteId: c.id,
      titulo: tForm.titulo,
      responsavelId: tForm.responsavelId || currentUserId,
      prazo: tForm.prazo ? new Date(tForm.prazo) : undefined,
      prioridade: tForm.prioridade,
      status: 'pendente',
      createdAt: new Date(),
    }
    addTarefaCliente(c.id, t)
    setTForm({ titulo: '', responsavelId: '', prazo: '', prioridade: 'media' })
    setShowTarefaForm(false)
  }

  function handleAddLancamento() {
    if (!lForm.descricao || !lForm.valor) return
    const l: LancamentoCliente = {
      id: `lc_${Date.now()}`,
      clienteId: c.id,
      tipo: lForm.tipo,
      descricao: lForm.descricao,
      valor: parseFloat(lForm.valor),
      vencimento: lForm.vencimento ? new Date(lForm.vencimento) : new Date(),
      status: 'pendente',
      criadoEm: new Date(),
    }
    addLancamentoCliente(c.id, l)
    setLForm({ tipo: 'honorario', descricao: '', valor: '', vencimento: '' })
    setShowLancModal(false)
  }

  function handleUpload() {
    const doc: DocumentoCliente = {
      id: `dc_${Date.now()}`,
      clienteId: c.id,
      nome: 'Documento.pdf',
      tipo: 'application/pdf',
      tamanho: 204800,
      status: 'pendente',
      uploadedBy: currentUserId,
      createdAt: new Date(),
    }
    addDocumentoCliente(c.id, doc)
  }

  const hoje = new Date()
  hoje.setHours(0, 0, 0, 0)

  const prioridadeColors: Record<TarefaCliente['prioridade'], string> = {
    alta: 'bg-red-100 text-red-700',
    media: 'bg-yellow-100 text-yellow-700',
    baixa: 'bg-green-100 text-green-700',
  }

  const docStatusColors: Record<DocumentoCliente['status'], string> = {
    pendente: 'bg-yellow-100 text-yellow-700',
    recebido: 'bg-green-100 text-green-700',
    analisado: 'bg-blue-100 text-blue-700',
  }

  const lancStatusColors: Record<LancamentoCliente['status'], string> = {
    pendente: 'bg-yellow-100 text-yellow-700',
    pago: 'bg-green-100 text-green-700',
    vencido: 'bg-red-100 text-red-700',
  }

  const reuniaoStatusColors: Record<Reuniao['status'], string> = {
    agendada: 'bg-blue-100 text-blue-700',
    realizada: 'bg-green-100 text-green-700',
    cancelada: 'bg-slate-100 text-slate-600',
  }

  return (
    <div className="p-4 md:p-6 bg-slate-50 min-h-full space-y-4">
      {/* Back */}
      <button onClick={() => navigate('/clientes')} className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-800">
        <ChevronLeft className="w-4 h-4" /> Clientes
      </button>

      {/* Header card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
        <div className="flex flex-wrap gap-4 items-start">
          {/* Avatar + info */}
          <div className="flex items-center gap-4 flex-1 min-w-60">
            <div className={cn('w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0', bgColor)}>
              {initials}
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">{cliente.nome}</h1>
              <div className="flex flex-wrap items-center gap-2 mt-1">
                <span className={cn('text-xs px-2.5 py-1 rounded-full font-medium', STATUS_COLORS[cliente.status])}>
                  {STATUS_LABELS[cliente.status]}
                </span>
                {cliente.areaJuridica && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-medium">{cliente.areaJuridica}</span>
                )}
              </div>
            </div>
          </div>

          {/* Contact pills */}
          <div className="flex flex-wrap gap-2 items-center flex-1 min-w-60">
            {cliente.cpfCnpj && (
              <span className="flex items-center gap-1 text-xs bg-slate-50 border border-slate-200 rounded-full px-3 py-1 text-slate-600 font-mono">{cliente.cpfCnpj}</span>
            )}
            {cliente.telefone && (
              <span className="flex items-center gap-1 text-xs bg-slate-50 border border-slate-200 rounded-full px-3 py-1 text-slate-600">
                <Phone className="w-3 h-3" /> {cliente.telefone}
              </span>
            )}
            {cliente.whatsapp && (
              <span className="flex items-center gap-1 text-xs bg-green-50 border border-green-200 rounded-full px-3 py-1 text-green-700">
                <MessageCircle className="w-3 h-3" /> {cliente.whatsapp}
              </span>
            )}
            {cliente.email && (
              <span className="flex items-center gap-1 text-xs bg-slate-50 border border-slate-200 rounded-full px-3 py-1 text-slate-600">
                <Mail className="w-3 h-3" /> {cliente.email}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-2 border border-slate-200 text-slate-700 rounded-xl text-sm hover:bg-slate-50">
              <Edit3 className="w-4 h-4" /> Editar
            </button>
            <button
              onClick={() => setShowConvert(true)}
              className="flex items-center gap-1.5 px-3 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700"
            >
              <Zap className="w-4 h-4" /> Converter em Processo
            </button>
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <button
          className="w-full flex items-center justify-between px-5 py-3 hover:bg-slate-50"
          onClick={() => setChecklistOpen(o => !o)}
        >
          <div className="flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-blue-600" />
            <span className="font-semibold text-slate-800 text-sm">Checklist da Assistente</span>
            <span className="text-xs text-slate-500">{checklistDone}/{checklistTotal} concluídos</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-32 bg-slate-200 rounded-full h-2">
              <div
                className="bg-blue-500 h-2 rounded-full transition-all"
                style={{ width: `${checklistTotal > 0 ? (checklistDone / checklistTotal) * 100 : 0}%` }}
              />
            </div>
            <span className="text-xs text-slate-400">{checklistOpen ? '▲' : '▼'}</span>
          </div>
        </button>
        {checklistOpen && (
          <div className="px-5 pb-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
            {cliente.checklist.map(item => (
              <button
                key={item.id}
                onClick={() => toggleChecklist(cliente.id, item.id, currentUserId)}
                className="flex items-center gap-2 text-left p-2 rounded-lg hover:bg-slate-50 group"
              >
                <div className={cn('w-4 h-4 rounded border-2 flex items-center justify-center flex-shrink-0 transition-colors',
                  item.concluido ? 'bg-blue-600 border-blue-600' : 'border-slate-300 group-hover:border-blue-400'
                )}>
                  {item.concluido && <span className="text-white text-[10px]">✓</span>}
                </div>
                <span className={cn('text-sm', item.concluido ? 'line-through text-slate-400' : 'text-slate-700')}>{item.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="border-b border-slate-100 overflow-x-auto">
          <div className="flex min-w-max">
            {TABS.map((t, i) => (
              <button
                key={t}
                onClick={() => setActiveTab(i)}
                className={cn('px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors',
                  activeTab === i ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-800'
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="p-5">
          {/* ─── Tab 0: Dados Gerais ─── */}
          {activeTab === 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2 space-y-5">
                <div className="border border-slate-100 rounded-xl p-4">
                  <h3 className="font-semibold text-slate-800 mb-3 text-sm">Dados Pessoais</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Nome', value: cliente.nome },
                      { label: 'CPF / CNPJ', value: cliente.cpfCnpj },
                      { label: 'RG', value: cliente.rg },
                      { label: 'Nascimento', value: formatDate(cliente.dataNascimento) },
                      { label: 'Estado Civil', value: cliente.estadoCivil },
                      { label: 'Profissão', value: cliente.profissao },
                    ].map(({ label, value }) => (
                      <div key={label}>
                        <p className="text-xs text-slate-400">{label}</p>
                        <p className="text-sm text-slate-800 font-medium">{value || '-'}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border border-slate-100 rounded-xl p-4">
                  <h3 className="font-semibold text-slate-800 mb-3 text-sm">Contato</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div><p className="text-xs text-slate-400">Telefone</p><p className="text-sm text-slate-800">{cliente.telefone || '-'}</p></div>
                    <div><p className="text-xs text-slate-400">WhatsApp</p><p className="text-sm text-slate-800">{cliente.whatsapp || '-'}</p></div>
                    <div className="col-span-2"><p className="text-xs text-slate-400">E-mail</p><p className="text-sm text-slate-800">{cliente.email || '-'}</p></div>
                  </div>
                </div>

                <div className="border border-slate-100 rounded-xl p-4">
                  <h3 className="font-semibold text-slate-800 mb-3 text-sm">Endereço</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div><p className="text-xs text-slate-400">CEP</p><p className="text-sm text-slate-800">{cliente.cep || '-'}</p></div>
                    <div><p className="text-xs text-slate-400">Rua / Número</p><p className="text-sm text-slate-800">{cliente.rua ? `${cliente.rua}, ${cliente.numero || 's/n'}` : '-'}</p></div>
                    <div><p className="text-xs text-slate-400">Complemento</p><p className="text-sm text-slate-800">{cliente.complemento || '-'}</p></div>
                    <div><p className="text-xs text-slate-400">Bairro</p><p className="text-sm text-slate-800">{cliente.bairro || '-'}</p></div>
                    <div><p className="text-xs text-slate-400">Cidade</p><p className="text-sm text-slate-800">{cliente.cidade || '-'}</p></div>
                    <div><p className="text-xs text-slate-400">Estado</p><p className="text-sm text-slate-800">{cliente.estado || '-'}</p></div>
                  </div>
                </div>

                <div className="border border-slate-100 rounded-xl p-4">
                  <h3 className="font-semibold text-slate-800 mb-3 text-sm">Classificação</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <div><p className="text-xs text-slate-400">Área Jurídica</p><p className="text-sm text-slate-800">{cliente.areaJuridica || '-'}</p></div>
                    <div><p className="text-xs text-slate-400">Origem</p><p className="text-sm text-slate-800">{cliente.origemCliente || '-'}</p></div>
                    <div>
                      <p className="text-xs text-slate-400 mb-1">Responsável</p>
                      {resp ? (
                        <div className="flex items-center gap-2">
                          <Avatar funcionario={resp} size="xs" />
                          <span className="text-sm text-slate-800">{resp.nome}</span>
                        </div>
                      ) : <p className="text-sm text-slate-800">-</p>}
                    </div>
                    <div><p className="text-xs text-slate-400">Cadastro</p><p className="text-sm text-slate-800">{formatDate(cliente.createdAt)}</p></div>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="border border-slate-100 rounded-xl p-4">
                  <h3 className="font-semibold text-slate-800 mb-3 text-sm">Observações</h3>
                  <p className="text-sm text-slate-600 whitespace-pre-wrap">{cliente.observacoes || 'Nenhuma observação.'}</p>
                </div>

                <div className="border border-slate-100 rounded-xl p-4">
                  <h3 className="font-semibold text-slate-800 mb-3 text-sm">Processos Vinculados</h3>
                  {cliente.processosIds.length === 0 ? (
                    <p className="text-sm text-slate-400">Nenhum processo vinculado.</p>
                  ) : (
                    <div className="space-y-2">
                      {cliente.processosIds.map(pid => {
                        const p = processos.find(x => x.id === pid)
                        return (
                          <Link key={pid} to={`/processos/${pid}`} className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-50 text-sm text-blue-600 hover:text-blue-800">
                            <FileText className="w-3.5 h-3.5" />
                            {p ? p.titulo : pid}
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ─── Tab 1: Atendimento ─── */}
          {activeTab === 1 && (
            <div className="space-y-5">
              {/* Timeline */}
              <div className="space-y-3">
                {cliente.atendimentos.length === 0 ? (
                  <p className="text-slate-400 text-sm text-center py-6">Nenhum atendimento registrado.</p>
                ) : cliente.atendimentos.map(a => {
                  const ar = funcionarios.find(f => f.id === a.responsavelId)
                  return (
                    <div key={a.id} className="flex gap-3">
                      <div className="flex flex-col items-center">
                        <div className={cn('w-3 h-3 rounded-full mt-1 flex-shrink-0', TIPO_ATENDIMENTO_COLORS[a.tipo])} />
                        <div className="flex-1 w-0.5 bg-slate-200 mt-1" />
                      </div>
                      <div className="flex-1 bg-slate-50 rounded-xl p-3 mb-2">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-slate-700">{TIPO_ATENDIMENTO_LABELS[a.tipo]}</span>
                          <span className="text-xs text-slate-400">{formatDateTime(a.data)}</span>
                          {ar && <Avatar funcionario={ar} size="xs" showTooltip />}
                        </div>
                        <p className="text-sm text-slate-700">{a.descricao}</p>
                        {a.proximoContato && (
                          <p className="text-xs text-blue-600 mt-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> Próximo contato: {formatDate(a.proximoContato)}
                          </p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Form */}
              <div className="border border-slate-200 rounded-xl p-4 space-y-3">
                <h3 className="font-semibold text-slate-800 text-sm">Registrar Atendimento</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Tipo</label>
                    <select value={atForm.tipo} onChange={e => setAtForm(f => ({ ...f, tipo: e.target.value as Atendimento['tipo'] }))} className={inputClass}>
                      {Object.entries(TIPO_ATENDIMENTO_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Data</label>
                    <input type="date" value={atForm.data} onChange={e => setAtForm(f => ({ ...f, data: e.target.value }))} className={inputClass} />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Descrição</label>
                  <textarea value={atForm.descricao} onChange={e => setAtForm(f => ({ ...f, descricao: e.target.value }))} className={cn(inputClass, 'resize-none')} rows={3} placeholder="Descreva o atendimento..." />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>Próximo contato</label>
                    <input type="date" value={atForm.proximoContato} onChange={e => setAtForm(f => ({ ...f, proximoContato: e.target.value }))} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Responsável</label>
                    <select value={atForm.responsavelId} onChange={e => setAtForm(f => ({ ...f, responsavelId: e.target.value }))} className={inputClass}>
                      <option value="">Selecione</option>
                      {funcionarios.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
                    </select>
                  </div>
                </div>
                <button onClick={handleAddAtendimento} className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700">
                  <Plus className="w-4 h-4" /> Registrar Atendimento
                </button>
              </div>
            </div>
          )}

          {/* ─── Tab 2: Documentos ─── */}
          {activeTab === 2 && (
            <div className="space-y-4">
              <div
                onClick={handleUpload}
                className="border-2 border-dashed border-slate-300 rounded-xl p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
              >
                <Upload className="w-8 h-8 mx-auto text-slate-400 mb-2" />
                <p className="text-sm font-medium text-slate-600">Clique para fazer upload ou arraste arquivos aqui</p>
                <p className="text-xs text-slate-400 mt-1">PDF, DOC, JPG, PNG até 10MB</p>
              </div>

              {cliente.documentos.length === 0 ? (
                <p className="text-slate-400 text-sm text-center py-4">Nenhum documento.</p>
              ) : (
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border border-slate-100 rounded-xl">
                    <tr>
                      <th className="text-left px-4 py-2 font-semibold text-slate-600">Nome</th>
                      <th className="text-left px-4 py-2 font-semibold text-slate-600">Status</th>
                      <th className="text-left px-4 py-2 font-semibold text-slate-600">Data</th>
                      <th className="px-4 py-2"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {cliente.documentos.map(doc => (
                      <tr key={doc.id} className="hover:bg-slate-50">
                        <td className="px-4 py-2 text-slate-800">{doc.nome}</td>
                        <td className="px-4 py-2">
                          <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', docStatusColors[doc.status])}>
                            {doc.status}
                          </span>
                        </td>
                        <td className="px-4 py-2 text-slate-500 text-xs">{formatDate(doc.createdAt)}</td>
                        <td className="px-4 py-2">
                          <button
                            onClick={() => {/* toggle */ }}
                            className="text-xs text-blue-600 hover:underline"
                          >
                            Alterar status
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {/* ─── Tab 3: Reuniões ─── */}
          {activeTab === 3 && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button onClick={() => setShowReuniaoModal(true)} className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700">
                  <Plus className="w-4 h-4" /> Agendar Reunião
                </button>
              </div>
              {cliente.reunioes.length === 0 ? (
                <p className="text-slate-400 text-sm text-center py-8">Nenhuma reunião agendada.</p>
              ) : (
                <div className="space-y-3">
                  {cliente.reunioes.map(r => (
                    <div key={r.id} className="border border-slate-100 rounded-xl p-4 flex gap-4">
                      <div className="flex flex-col items-center bg-blue-50 rounded-xl p-3 flex-shrink-0 min-w-14 text-center">
                        <span className="text-xs text-blue-500 font-medium">{formatDate(r.data, 'MMM').toUpperCase()}</span>
                        <span className="text-2xl font-bold text-blue-700 leading-none">{formatDate(r.data, 'dd')}</span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-slate-800 text-sm">{r.titulo}</h4>
                          <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', reuniaoStatusColors[r.status])}>
                            {r.status}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                          {r.modalidade === 'presencial' ? (
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{r.local || 'Presencial'}</span>
                          ) : (
                            <span className="flex items-center gap-1"><Video className="w-3 h-3" />Videoconferência</span>
                          )}
                          {r.duracao && <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{r.duracao} min</span>}
                        </div>
                        {r.notas && <p className="text-xs text-slate-500 mt-2">{r.notas}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {showReuniaoModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                  <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                      <h2 className="text-lg font-bold text-slate-900">Agendar Reunião</h2>
                      <button onClick={() => setShowReuniaoModal(false)} className="p-1.5 hover:bg-slate-100 rounded-lg"><X className="w-4 h-4" /></button>
                    </div>
                    <div className="p-6 space-y-3">
                      <div>
                        <label className={labelClass}>Título *</label>
                        <input value={rForm.titulo} onChange={e => setRForm(f => ({ ...f, titulo: e.target.value }))} className={inputClass} placeholder="Título da reunião" />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className={labelClass}>Data *</label>
                          <input type="date" value={rForm.data} onChange={e => setRForm(f => ({ ...f, data: e.target.value }))} className={inputClass} />
                        </div>
                        <div>
                          <label className={labelClass}>Hora</label>
                          <input type="time" value={rForm.hora} onChange={e => setRForm(f => ({ ...f, hora: e.target.value }))} className={inputClass} />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className={labelClass}>Duração (min)</label>
                          <input type="number" value={rForm.duracao} onChange={e => setRForm(f => ({ ...f, duracao: e.target.value }))} className={inputClass} placeholder="60" />
                        </div>
                        <div>
                          <label className={labelClass}>Modalidade</label>
                          <select value={rForm.modalidade} onChange={e => setRForm(f => ({ ...f, modalidade: e.target.value as Reuniao['modalidade'] }))} className={inputClass}>
                            <option value="presencial">Presencial</option>
                            <option value="videoconferencia">Videoconferência</option>
                          </select>
                        </div>
                      </div>
                      {rForm.modalidade === 'presencial' && (
                        <div>
                          <label className={labelClass}>Local</label>
                          <input value={rForm.local} onChange={e => setRForm(f => ({ ...f, local: e.target.value }))} className={inputClass} placeholder="Endereço ou sala" />
                        </div>
                      )}
                      {rForm.modalidade === 'videoconferencia' && (
                        <div>
                          <label className={labelClass}>Link da reunião</label>
                          <input value={rForm.linkVideo} onChange={e => setRForm(f => ({ ...f, linkVideo: e.target.value }))} className={inputClass} placeholder="https://meet.google.com/..." />
                        </div>
                      )}
                      <div>
                        <label className={labelClass}>Responsável</label>
                        <select value={rForm.responsavelId} onChange={e => setRForm(f => ({ ...f, responsavelId: e.target.value }))} className={inputClass}>
                          <option value="">Selecione</option>
                          {funcionarios.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className={labelClass}>Notas</label>
                        <textarea value={rForm.notas} onChange={e => setRForm(f => ({ ...f, notas: e.target.value }))} className={cn(inputClass, 'resize-none')} rows={2} />
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 px-6 pb-6">
                      <button onClick={() => setShowReuniaoModal(false)} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl">Cancelar</button>
                      <button onClick={handleAddReuniao} className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700">Agendar</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ─── Tab 4: Tarefas ─── */}
          {activeTab === 4 && (
            <div className="space-y-4">
              <div className="flex justify-end">
                <button onClick={() => setShowTarefaForm(t => !t)} className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700">
                  <Plus className="w-4 h-4" /> Adicionar Tarefa
                </button>
              </div>

              {showTarefaForm && (
                <div className="border border-slate-200 rounded-xl p-4 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="col-span-2">
                      <label className={labelClass}>Título</label>
                      <input value={tForm.titulo} onChange={e => setTForm(f => ({ ...f, titulo: e.target.value }))} className={inputClass} placeholder="Título da tarefa" />
                    </div>
                    <div>
                      <label className={labelClass}>Responsável</label>
                      <select value={tForm.responsavelId} onChange={e => setTForm(f => ({ ...f, responsavelId: e.target.value }))} className={inputClass}>
                        <option value="">Selecione</option>
                        {funcionarios.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Prazo</label>
                      <input type="date" value={tForm.prazo} onChange={e => setTForm(f => ({ ...f, prazo: e.target.value }))} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Prioridade</label>
                      <select value={tForm.prioridade} onChange={e => setTForm(f => ({ ...f, prioridade: e.target.value as TarefaCliente['prioridade'] }))} className={inputClass}>
                        <option value="alta">Alta</option>
                        <option value="media">Média</option>
                        <option value="baixa">Baixa</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={handleAddTarefa} className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700">Salvar</button>
                    <button onClick={() => setShowTarefaForm(false)} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl">Cancelar</button>
                  </div>
                </div>
              )}

              {cliente.tarefas.length === 0 ? (
                <p className="text-slate-400 text-sm text-center py-8">Nenhuma tarefa.</p>
              ) : (
                <table className="w-full text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="text-left px-3 py-2 font-semibold text-slate-600 w-6"></th>
                      <th className="text-left px-3 py-2 font-semibold text-slate-600">Tarefa</th>
                      <th className="text-left px-3 py-2 font-semibold text-slate-600 hidden md:table-cell">Responsável</th>
                      <th className="text-left px-3 py-2 font-semibold text-slate-600">Prazo</th>
                      <th className="text-left px-3 py-2 font-semibold text-slate-600 hidden sm:table-cell">Prioridade</th>
                      <th className="text-left px-3 py-2 font-semibold text-slate-600">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {cliente.tarefas.map(t => {
                      const prazoDate = t.prazo ? new Date(t.prazo) : null
                      const atrasada = prazoDate && prazoDate < hoje && t.status !== 'concluida'
                      const hoje2 = prazoDate && prazoDate.toDateString() === hoje.toDateString() && t.status !== 'concluida'
                      const tr2 = funcionarios.find(f => f.id === t.responsavelId)
                      return (
                        <tr key={t.id} className={cn('transition-colors',
                          t.status === 'concluida' ? 'bg-slate-50' : atrasada ? 'bg-red-50' : hoje2 ? 'bg-orange-50' : 'hover:bg-slate-50'
                        )}>
                          <td className="px-3 py-2">
                            <button onClick={() => updateTarefaCliente(cliente.id, t.id, { status: t.status === 'concluida' ? 'pendente' : 'concluida' })}>
                              {t.status === 'concluida' ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <div className="w-4 h-4 rounded-full border-2 border-slate-300 hover:border-blue-500" />}
                            </button>
                          </td>
                          <td className="px-3 py-2">
                            <span className={cn(t.status === 'concluida' && 'line-through text-slate-400')}>{t.titulo}</span>
                          </td>
                          <td className="px-3 py-2 hidden md:table-cell">
                            {tr2 ? <div className="flex items-center gap-1.5"><Avatar funcionario={tr2} size="xs" /><span className="text-xs text-slate-600">{tr2.nome}</span></div> : '-'}
                          </td>
                          <td className="px-3 py-2 text-xs text-slate-500">
                            {t.prazo ? (
                              <span className={cn(atrasada && 'text-red-600 font-medium', hoje2 && 'text-orange-600 font-medium')}>
                                {formatDate(t.prazo)}
                                {atrasada && <AlertCircle className="w-3 h-3 inline ml-1" />}
                              </span>
                            ) : '-'}
                          </td>
                          <td className="px-3 py-2 hidden sm:table-cell">
                            <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', prioridadeColors[t.prioridade])}>{t.prioridade}</span>
                          </td>
                          <td className="px-3 py-2">
                            <span className="text-xs text-slate-500">{t.status}</span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {/* ─── Tab 5: Financeiro ─── */}
          {activeTab === 5 && (
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { label: 'A Receber', value: formatCurrency(aReceber), color: 'text-blue-700' },
                  { label: 'Recebido', value: formatCurrency(recebido), color: 'text-green-700' },
                  { label: 'Total Despesas', value: formatCurrency(despesas), color: 'text-red-700' },
                ].map(({ label, value, color }) => (
                  <div key={label} className="border border-slate-100 rounded-xl p-4">
                    <p className="text-xs text-slate-500">{label}</p>
                    <p className={cn('text-xl font-bold mt-1', color)}>{value}</p>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button onClick={() => setShowLancModal(true)} className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700">
                  <Plus className="w-4 h-4" /> Novo Lançamento
                </button>
              </div>

              {cliente.lancamentos.length === 0 ? (
                <p className="text-slate-400 text-sm text-center py-8">Nenhum lançamento.</p>
              ) : (
                <table className="w-full text-sm">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="text-left px-4 py-2 font-semibold text-slate-600">Descrição</th>
                      <th className="text-left px-4 py-2 font-semibold text-slate-600">Tipo</th>
                      <th className="text-left px-4 py-2 font-semibold text-slate-600">Valor</th>
                      <th className="text-left px-4 py-2 font-semibold text-slate-600">Vencimento</th>
                      <th className="text-left px-4 py-2 font-semibold text-slate-600">Status</th>
                      <th className="px-4 py-2"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {cliente.lancamentos.map(l => (
                      <tr key={l.id} className="hover:bg-slate-50">
                        <td className="px-4 py-2 text-slate-800">{l.descricao}</td>
                        <td className="px-4 py-2 text-slate-500 text-xs">{l.tipo}</td>
                        <td className="px-4 py-2 font-medium text-slate-800">{formatCurrency(l.valor)}</td>
                        <td className="px-4 py-2 text-slate-500 text-xs">{formatDate(l.vencimento)}</td>
                        <td className="px-4 py-2">
                          <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', lancStatusColors[l.status])}>
                            {l.status}
                          </span>
                        </td>
                        <td className="px-4 py-2">
                          {l.status === 'pendente' && (
                            <button onClick={() => updateLancamentoCliente(cliente.id, l.id, { status: 'pago' })} className="text-xs text-green-600 hover:underline">
                              Marcar pago
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {showLancModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                  <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm">
                    <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                      <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2"><DollarSign className="w-5 h-5 text-green-600" />Novo Lançamento</h2>
                      <button onClick={() => setShowLancModal(false)} className="p-1.5 hover:bg-slate-100 rounded-lg"><X className="w-4 h-4" /></button>
                    </div>
                    <div className="p-6 space-y-3">
                      <div>
                        <label className={labelClass}>Tipo</label>
                        <select value={lForm.tipo} onChange={e => setLForm(f => ({ ...f, tipo: e.target.value as LancamentoCliente['tipo'] }))} className={inputClass}>
                          <option value="honorario">Honorário</option>
                          <option value="despesa">Despesa</option>
                          <option value="reembolso">Reembolso</option>
                        </select>
                      </div>
                      <div>
                        <label className={labelClass}>Descrição</label>
                        <input value={lForm.descricao} onChange={e => setLForm(f => ({ ...f, descricao: e.target.value }))} className={inputClass} placeholder="Descrição" />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className={labelClass}>Valor (R$)</label>
                          <input type="number" value={lForm.valor} onChange={e => setLForm(f => ({ ...f, valor: e.target.value }))} className={inputClass} placeholder="0.00" />
                        </div>
                        <div>
                          <label className={labelClass}>Vencimento</label>
                          <input type="date" value={lForm.vencimento} onChange={e => setLForm(f => ({ ...f, vencimento: e.target.value }))} className={inputClass} />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 px-6 pb-6">
                      <button onClick={() => setShowLancModal(false)} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-xl">Cancelar</button>
                      <button onClick={handleAddLancamento} className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700">Salvar</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ─── Tab 6: Processos ─── */}
          {activeTab === 6 && (
            <div className="space-y-4">
              {linkedProcessos.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <FileText className="w-10 h-10 mx-auto text-slate-300" />
                  <p className="text-slate-500 font-medium">Nenhum processo vinculado</p>
                  <p className="text-slate-400 text-sm">Converta este cliente em processo para iniciar o acompanhamento jurídico.</p>
                  <button onClick={() => setShowConvert(true)} className="flex items-center gap-2 px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 mx-auto">
                    <Zap className="w-4 h-4" /> Converter em Processo
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {linkedProcessos.map(p => {
                    const pResp = funcionarios.find(f => f.id === p.responsavelId)
                    return (
                      <div key={p.id} className="border border-slate-100 rounded-xl p-4 flex items-center justify-between hover:bg-slate-50">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-slate-800 text-sm">{p.titulo}</h4>
                            <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium',
                              p.status === 'andamento' ? 'bg-blue-100 text-blue-700' :
                              p.status === 'prazo_critico' ? 'bg-red-100 text-red-700' :
                              p.status === 'concluido' ? 'bg-green-100 text-green-700' :
                              'bg-slate-100 text-slate-600'
                            )}>{p.status}</span>
                          </div>
                          <p className="text-xs text-slate-400 font-mono">{p.numeroCNJ}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{p.tribunal}</span>
                            {pResp && <div className="flex items-center gap-1"><Avatar funcionario={pResp} size="xs" /><span className="text-xs text-slate-500">{pResp.nome}</span></div>}
                          </div>
                        </div>
                        <Link to={`/processos/${p.id}`} className="ml-4 px-3 py-1.5 text-sm text-blue-600 border border-blue-200 rounded-xl hover:bg-blue-50 flex-shrink-0">
                          Ver Processo →
                        </Link>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {showConvert && <ConvertModal cliente={cliente} onClose={() => setShowConvert(false)} />}
    </div>
  )
}
