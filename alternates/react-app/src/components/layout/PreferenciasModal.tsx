import { useState } from 'react'
import {
  X, Palette, Bell, Calendar, Home, LayoutList, Lock, Save, RotateCcw,
  Sun, Moon, Monitor, AlignJustify, AlignLeft, Minus,
  Mail, Smartphone, MessageCircle, Globe, CheckSquare,
  LayoutDashboard, Users, TrendingUp, Rocket, Building2,
  UserCircle, DollarSign, BarChart3, Brain, BellOff,
  List, Kanban, Clock, ArrowUpDown, Eye, EyeOff,
} from 'lucide-react'
import { cn } from '../../lib/utils'

interface PreferenciasModalProps {
  onClose: () => void
}

// ─── Tipos ────────────────────────────────────────────────────────────────────

type Tab = 'aparencia' | 'notificacoes' | 'calendario' | 'inicio' | 'tarefas' | 'privacidade'

const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: 'aparencia',    label: 'Aparência',       icon: Palette     },
  { id: 'notificacoes', label: 'Notificações',     icon: Bell        },
  { id: 'calendario',   label: 'Calendário',       icon: Calendar    },
  { id: 'inicio',       label: 'Página inicial',   icon: Home        },
  { id: 'tarefas',      label: 'Tarefas',          icon: LayoutList  },
  { id: 'privacidade',  label: 'Visibilidade',      icon: Lock        },
]

const modulosInicio = [
  { id: 'dashboard',           label: 'Dashboard',            icon: LayoutDashboard },
  { id: 'clientes',            label: 'Clientes',             icon: Users           },
  { id: 'comercial',           label: 'Comercial',            icon: TrendingUp      },
  { id: 'implantacao',         label: 'Implantação',          icon: Rocket          },
  { id: 'departamentos',       label: 'Departamentos',        icon: Building2       },
  { id: 'tarefas',             label: 'Tarefas',              icon: CheckSquare     },
  { id: 'portal-funcionario',  label: 'Portal do Funcionário',icon: UserCircle      },
  { id: 'financeiro',          label: 'Financeiro',           icon: DollarSign      },
  { id: 'gestao',              label: 'Gestão',               icon: BarChart3       },
  { id: 'central-inteligencia',label: 'Central de Inteligência', icon: Brain        },
]

// ─── Componentes auxiliares ───────────────────────────────────────────────────

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">{children}</p>
  )
}

function Toggle({
  checked,
  onChange,
  label,
  description,
  icon: Icon,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
  description?: string
  icon?: React.ElementType
}) {
  return (
    <label className="flex items-center justify-between gap-4 py-2.5 cursor-pointer group">
      <div className="flex items-center gap-3 min-w-0">
        {Icon && (
          <div className={cn(
            'w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors',
            checked ? 'bg-brand-green text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-brand-mint group-hover:text-brand-teal-dark'
          )}>
            <Icon className="w-3.5 h-3.5" />
          </div>
        )}
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-800">{label}</p>
          {description && <p className="text-xs text-slate-400 mt-0.5">{description}</p>}
        </div>
      </div>
      <div
        onClick={() => onChange(!checked)}
        className={cn(
          'relative flex-shrink-0 w-10 h-5 rounded-full transition-colors duration-200',
          checked ? 'bg-brand-green' : 'bg-slate-200'
        )}
      >
        <div className={cn(
          'absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all duration-200',
          checked ? 'left-5' : 'left-0.5'
        )} />
      </div>
    </label>
  )
}

function RadioCard<T extends string>({
  value, current, onChange, label, description, icon: Icon,
}: {
  value: T; current: T; onChange: (v: T) => void
  label: string; description?: string; icon?: React.ElementType
}) {
  const active = value === current
  return (
    <button
      onClick={() => onChange(value)}
      className={cn(
        'flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all w-full',
        active
          ? 'border-brand-green bg-brand-mint/30'
          : 'border-slate-200 bg-white hover:border-brand-teal/40 hover:bg-brand-mint/10'
      )}
    >
      {Icon && (
        <div className={cn(
          'w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0',
          active ? 'bg-brand-green text-white' : 'bg-slate-100 text-slate-500'
        )}>
          <Icon className="w-4 h-4" />
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className={cn('text-sm font-semibold', active ? 'text-brand-teal-dark' : 'text-slate-700')}>
          {label}
        </p>
        {description && <p className="text-xs text-slate-400 mt-0.5">{description}</p>}
      </div>
      <div className={cn(
        'w-4 h-4 rounded-full border-2 flex-shrink-0 transition-all',
        active ? 'border-brand-green bg-brand-green' : 'border-slate-300'
      )}>
        {active && <div className="w-full h-full rounded-full bg-white scale-[0.4]" />}
      </div>
    </button>
  )
}

// ─── Estado inicial ───────────────────────────────────────────────────────────

interface Prefs {
  tema: 'claro' | 'escuro' | 'sistema'
  densidade: 'compacta' | 'normal' | 'espaçada'
  fontSize: 'pequena' | 'media' | 'grande'
  idioma: string
  // notificações — canais
  notifEmail: boolean
  notifBrowser: boolean
  notifWhatsapp: boolean
  // notificações — eventos
  notifTarefasAtrasadas: boolean
  notifObrigacoesProximas: boolean
  notifSolicitacoesClientes: boolean
  notifInadimplencia: boolean
  notifCertificados: boolean
  notifNovasTarefas: boolean
  // notificações — frequência
  frequencia: 'imediato' | 'diario' | 'semanal'
  horarioResumo: string
  // calendário
  fusoHorario: string
  primeiroDia: 'domingo' | 'segunda'
  diasAntecedencia: number
  // início
  moduloInicial: string
  // tarefas
  visualizacaoTarefas: 'lista' | 'kanban' | 'calendario'
  ordenacaoTarefas: 'prazo' | 'prioridade' | 'cliente' | 'departamento'
  mostrarConcluidas: boolean
  // privacidade
  mostrarStatusOnline: boolean
  mostrarAgenda: boolean
}

const inicial: Prefs = {
  tema: 'claro',
  densidade: 'normal',
  fontSize: 'media',
  idioma: 'pt-BR',
  notifEmail: true,
  notifBrowser: true,
  notifWhatsapp: false,
  notifTarefasAtrasadas: true,
  notifObrigacoesProximas: true,
  notifSolicitacoesClientes: true,
  notifInadimplencia: true,
  notifCertificados: true,
  notifNovasTarefas: false,
  frequencia: 'imediato',
  horarioResumo: '08:00',
  fusoHorario: 'America/Sao_Paulo',
  primeiroDia: 'segunda',
  diasAntecedencia: 3,
  moduloInicial: 'dashboard',
  visualizacaoTarefas: 'lista',
  ordenacaoTarefas: 'prazo',
  mostrarConcluidas: false,
  mostrarStatusOnline: true,
  mostrarAgenda: false,
}

// ─── Modal principal ──────────────────────────────────────────────────────────

export function PreferenciasModal({ onClose }: PreferenciasModalProps) {
  const [prefs, setPrefs] = useState<Prefs>(inicial)
  const [activeTab, setActiveTab] = useState<Tab>('aparencia')
  const [saved, setSaved] = useState(false)
  const [restored, setRestored] = useState(false)

  function handleRestore() {
    setPrefs(inicial)
    setActiveTab('aparencia')
    setRestored(true)
    setTimeout(() => setRestored(false), 2000)
  }

  const set = <K extends keyof Prefs>(key: K, value: Prefs[K]) =>
    setPrefs(p => ({ ...p, [key]: value }))

  function handleSave() {
    setSaved(true)
    setTimeout(() => { setSaved(false); onClose() }, 1200)
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" onClick={onClose} />

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="pointer-events-auto bg-white rounded-2xl shadow-2xl w-full max-w-3xl flex overflow-hidden"
          style={{ maxHeight: '90vh' }}
          onClick={e => e.stopPropagation()}
        >

          {/* ── Sidebar de abas vertical ── */}
          <div className="w-56 flex-shrink-0 bg-slate-50 border-r border-slate-100 flex flex-col py-4">
            <div className="px-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-brand-teal-dark rounded-lg flex items-center justify-center">
                  <Palette className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 leading-tight">Preferências</p>
                  <p className="text-xs text-slate-400">Personalização</p>
                </div>
              </div>
            </div>

            <nav className="flex-1 px-2 space-y-0.5">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left transition-all text-sm whitespace-nowrap',
                    activeTab === tab.id
                      ? 'bg-brand-green text-white font-semibold shadow-sm'
                      : 'text-slate-600 hover:bg-brand-mint hover:text-brand-teal-dark'
                  )}
                >
                  <tab.icon className="w-3.5 h-3.5 flex-shrink-0" />
                  {tab.label}
                </button>
              ))}
            </nav>

            <div className="px-4 pt-4 border-t border-slate-200 mt-4">
              <button
                onClick={onClose}
                className="w-full px-3 py-2 text-xs text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>

          {/* ── Conteúdo ── */}
          <div className="flex-1 flex flex-col min-w-0">

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 flex-shrink-0">
              <div>
                <h2 className="font-bold text-slate-900 text-base">
                  {tabs.find(t => t.id === activeTab)?.label}
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">Personalize sua experiência</p>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Conteúdo das abas */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

              {/* ── APARÊNCIA ── */}
              {activeTab === 'aparencia' && (
                <>
                  <div>
                    <SectionTitle>Tema</SectionTitle>
                    <div className="grid grid-cols-3 gap-2">
                      {([
                        { value: 'claro',   label: 'Claro',    icon: Sun,     desc: 'Fundo branco' },
                        { value: 'escuro',  label: 'Escuro',   icon: Moon,    desc: 'Fundo escuro' },
                        { value: 'sistema', label: 'Sistema',  icon: Monitor, desc: 'Automático'   },
                      ] as const).map(o => (
                        <RadioCard
                          key={o.value}
                          value={o.value}
                          current={prefs.tema}
                          onChange={v => set('tema', v)}
                          label={o.label}
                          description={o.desc}
                          icon={o.icon}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <SectionTitle>Densidade da interface</SectionTitle>
                    <div className="grid grid-cols-3 gap-2">
                      {([
                        { value: 'compacta',  label: 'Compacta',  icon: Minus,        desc: 'Mais itens' },
                        { value: 'normal',    label: 'Normal',    icon: AlignJustify, desc: 'Padrão'     },
                        { value: 'espaçada',  label: 'Espaçada',  icon: AlignLeft,    desc: 'Mais espaço'},
                      ] as const).map(o => (
                        <RadioCard
                          key={o.value}
                          value={o.value}
                          current={prefs.densidade}
                          onChange={v => set('densidade', v)}
                          label={o.label}
                          description={o.desc}
                          icon={o.icon}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <SectionTitle>Tamanho da fonte</SectionTitle>
                    <div className="flex items-center gap-3 px-1">
                      <span className="text-xs text-slate-400">A</span>
                      <input
                        type="range" min={0} max={2}
                        value={prefs.fontSize === 'pequena' ? 0 : prefs.fontSize === 'media' ? 1 : 2}
                        onChange={e => set('fontSize', (['pequena', 'media', 'grande'] as const)[+e.target.value])}
                        className="flex-1 accent-brand-green"
                      />
                      <span className="text-base font-bold text-slate-600">A</span>
                    </div>
                    <p className="text-xs text-slate-400 text-center mt-1 capitalize">
                      {prefs.fontSize === 'media' ? 'Média (padrão)' : prefs.fontSize === 'pequena' ? 'Pequena' : 'Grande'}
                    </p>
                  </div>

                  <div>
                    <SectionTitle>Idioma</SectionTitle>
                    <select
                      value={prefs.idioma}
                      onChange={e => set('idioma', e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green bg-white"
                    >
                      <option value="pt-BR">Português (Brasil)</option>
                      <option value="en-US">English (US)</option>
                      <option value="es">Español</option>
                    </select>
                  </div>
                </>
              )}

              {/* ── NOTIFICAÇÕES ── */}
              {activeTab === 'notificacoes' && (
                <>
                  <div>
                    <SectionTitle>Canais de notificação</SectionTitle>
                    <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 overflow-hidden">
                      <div className="px-4">
                        <Toggle icon={Mail}          label="E-mail"          description="Notificações enviadas por e-mail" checked={prefs.notifEmail}    onChange={v => set('notifEmail', v)} />
                      </div>
                      <div className="px-4">
                        <Toggle icon={Globe}         label="Navegador"       description="Push notifications no browser"   checked={prefs.notifBrowser}  onChange={v => set('notifBrowser', v)} />
                      </div>
                      <div className="px-4">
                        <Toggle icon={MessageCircle} label="WhatsApp"        description="Requer integração ativa"          checked={prefs.notifWhatsapp} onChange={v => set('notifWhatsapp', v)} />
                      </div>
                    </div>
                  </div>

                  <div>
                    <SectionTitle>Quero ser notificado sobre</SectionTitle>
                    <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 overflow-hidden">
                      {[
                        { key: 'notifTarefasAtrasadas',    label: 'Tarefas atrasadas',          desc: 'Quando uma tarefa passa do prazo',              icon: Clock         },
                        { key: 'notifObrigacoesProximas',  label: 'Obrigações próximas',         desc: `Dias antes do vencimento (conforme calendário)`, icon: Calendar      },
                        { key: 'notifSolicitacoesClientes',label: 'Solicitações de clientes',    desc: 'Nova solicitação pelo portal do cliente',       icon: Users         },
                        { key: 'notifInadimplencia',       label: 'Inadimplência',               desc: 'Clientes com pagamento em atraso',              icon: DollarSign    },
                        { key: 'notifCertificados',        label: 'Certificados digitais',       desc: 'Certificados próximos do vencimento',           icon: Smartphone    },
                        { key: 'notifNovasTarefas',        label: 'Novas tarefas atribuídas',    desc: 'Quando alguém te atribui uma tarefa',           icon: CheckSquare   },
                      ].map(({ key, label, desc, icon }) => (
                        <div key={key} className="px-4">
                          <Toggle
                            icon={icon as React.ElementType}
                            label={label}
                            description={desc}
                            checked={prefs[key as keyof Prefs] as boolean}
                            onChange={v => set(key as keyof Prefs, v as never)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <SectionTitle>Frequência</SectionTitle>
                    <div className="space-y-2">
                      {([
                        { value: 'imediato', label: 'Imediato',        desc: 'Notifica assim que o evento ocorre',    icon: Bell    },
                        { value: 'diario',   label: 'Resumo diário',   desc: 'Um e-mail consolidado por dia',         icon: Clock   },
                        { value: 'semanal',  label: 'Resumo semanal',  desc: 'Um e-mail consolidado por semana',      icon: BellOff },
                      ] as const).map(o => (
                        <RadioCard key={o.value} value={o.value} current={prefs.frequencia} onChange={v => set('frequencia', v)} label={o.label} description={o.desc} icon={o.icon} />
                      ))}
                    </div>

                    {prefs.frequencia !== 'imediato' && (
                      <div className="mt-3 flex items-center gap-3">
                        <label className="text-xs font-semibold text-slate-600 whitespace-nowrap">Horário do resumo:</label>
                        <input
                          type="time"
                          value={prefs.horarioResumo}
                          onChange={e => set('horarioResumo', e.target.value)}
                          className="px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green bg-white"
                        />
                      </div>
                    )}
                  </div>
                </>
              )}

              {/* ── CALENDÁRIO E PRAZOS ── */}
              {activeTab === 'calendario' && (
                <>
                  <div>
                    <SectionTitle>Fuso horário</SectionTitle>
                    <select
                      value={prefs.fusoHorario}
                      onChange={e => set('fusoHorario', e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green bg-white"
                    >
                      <option value="America/Sao_Paulo">Brasília (UTC-3)</option>
                      <option value="America/Manaus">Manaus (UTC-4)</option>
                      <option value="America/Belem">Belém (UTC-3)</option>
                      <option value="America/Fortaleza">Fortaleza (UTC-3)</option>
                      <option value="America/Recife">Recife (UTC-3)</option>
                      <option value="America/Noronha">Fernando de Noronha (UTC-2)</option>
                    </select>
                  </div>

                  <div>
                    <SectionTitle>Primeiro dia da semana</SectionTitle>
                    <div className="grid grid-cols-2 gap-2">
                      {([
                        { value: 'segunda', label: 'Segunda-feira', desc: 'Padrão comercial' },
                        { value: 'domingo', label: 'Domingo',       desc: 'Padrão calendário' },
                      ] as const).map(o => (
                        <RadioCard key={o.value} value={o.value} current={prefs.primeiroDia} onChange={v => set('primeiroDia', v)} label={o.label} description={o.desc} />
                      ))}
                    </div>
                  </div>

                  <div>
                    <SectionTitle>Antecedência para alertas de vencimento</SectionTitle>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-600">Alertar com</p>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => set('diasAntecedencia', Math.max(1, prefs.diasAntecedencia - 1))}
                            className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-brand-mint transition-colors text-lg font-bold"
                          >−</button>
                          <span className="w-16 text-center font-bold text-brand-teal-dark text-lg">
                            {prefs.diasAntecedencia} dia{prefs.diasAntecedencia !== 1 ? 's' : ''}
                          </span>
                          <button
                            onClick={() => set('diasAntecedencia', Math.min(30, prefs.diasAntecedencia + 1))}
                            className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-brand-mint transition-colors text-lg font-bold"
                          >+</button>
                        </div>
                      </div>
                      <input
                        type="range" min={1} max={30}
                        value={prefs.diasAntecedencia}
                        onChange={e => set('diasAntecedencia', +e.target.value)}
                        className="w-full accent-brand-green"
                      />
                      <div className="flex justify-between text-xs text-slate-400">
                        <span>1 dia</span><span>15 dias</span><span>30 dias</span>
                      </div>
                    </div>
                    <p className="text-xs text-brand-mint bg-brand-teal-dark/10 text-brand-teal-dark px-3 py-2 rounded-lg mt-2">
                      Obrigações que vencem em até <strong>{prefs.diasAntecedencia} dias</strong> aparecerão nos alertas da Central de Inteligência.
                    </p>
                  </div>
                </>
              )}

              {/* ── PÁGINA INICIAL ── */}
              {activeTab === 'inicio' && (
                <div>
                  <SectionTitle>Módulo exibido ao fazer login</SectionTitle>
                  <div className="space-y-1.5">
                    {modulosInicio.map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        onClick={() => set('moduloInicial', id)}
                        className={cn(
                          'w-full flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all text-left',
                          prefs.moduloInicial === id
                            ? 'border-brand-green bg-brand-mint/30'
                            : 'border-transparent bg-slate-50 hover:bg-brand-mint/20 hover:border-brand-teal/20'
                        )}
                      >
                        <div className={cn(
                          'w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors',
                          prefs.moduloInicial === id ? 'bg-brand-green text-white' : 'bg-white text-slate-500 shadow-sm'
                        )}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className={cn('text-sm font-medium', prefs.moduloInicial === id ? 'text-brand-teal-dark' : 'text-slate-700')}>
                          {label}
                        </span>
                        {prefs.moduloInicial === id && (
                          <span className="ml-auto text-xs bg-brand-green text-white px-2 py-0.5 rounded-full font-medium">
                            Selecionado
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* ── VISUALIZAÇÃO DE TAREFAS ── */}
              {activeTab === 'tarefas' && (
                <>
                  <div>
                    <SectionTitle>Modo de visualização padrão</SectionTitle>
                    <div className="grid grid-cols-3 gap-2">
                      {([
                        { value: 'lista',     label: 'Lista',      icon: List,        desc: 'Linhas e colunas'  },
                        { value: 'kanban',    label: 'Kanban',     icon: Kanban,      desc: 'Colunas por status'},
                        { value: 'calendario',label: 'Calendário', icon: Calendar,    desc: 'Por data'          },
                      ] as const).map(o => (
                        <RadioCard key={o.value} value={o.value} current={prefs.visualizacaoTarefas} onChange={v => set('visualizacaoTarefas', v)} label={o.label} description={o.desc} icon={o.icon} />
                      ))}
                    </div>
                  </div>

                  <div>
                    <SectionTitle>Ordenação padrão</SectionTitle>
                    <div className="space-y-1.5">
                      {([
                        { value: 'prazo',        label: 'Por prazo',          desc: 'Mais urgentes primeiro'   },
                        { value: 'prioridade',   label: 'Por prioridade',     desc: 'Alta → Média → Baixa'     },
                        { value: 'cliente',      label: 'Por cliente',        desc: 'Ordem alfabética'         },
                        { value: 'departamento', label: 'Por departamento',   desc: 'Agrupado por setor'       },
                      ] as const).map(o => (
                        <button
                          key={o.value}
                          onClick={() => set('ordenacaoTarefas', o.value)}
                          className={cn(
                            'w-full flex items-center gap-3 px-4 py-2.5 rounded-xl border-2 text-left transition-all',
                            prefs.ordenacaoTarefas === o.value
                              ? 'border-brand-green bg-brand-mint/30'
                              : 'border-transparent bg-slate-50 hover:bg-brand-mint/20'
                          )}
                        >
                          <ArrowUpDown className={cn('w-4 h-4 flex-shrink-0', prefs.ordenacaoTarefas === o.value ? 'text-brand-green' : 'text-slate-400')} />
                          <div>
                            <p className={cn('text-sm font-medium', prefs.ordenacaoTarefas === o.value ? 'text-brand-teal-dark' : 'text-slate-700')}>{o.label}</p>
                            <p className="text-xs text-slate-400">{o.desc}</p>
                          </div>
                          {prefs.ordenacaoTarefas === o.value && (
                            <div className="ml-auto w-4 h-4 rounded-full bg-brand-green flex items-center justify-center">
                              <div className="w-1.5 h-1.5 bg-white rounded-full" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 overflow-hidden">
                    <div className="px-4">
                      <Toggle
                        icon={CheckSquare}
                        label="Exibir tarefas concluídas"
                        description="Mostra tarefas finalizadas junto com as abertas"
                        checked={prefs.mostrarConcluidas}
                        onChange={v => set('mostrarConcluidas', v)}
                      />
                    </div>
                  </div>
                </>
              )}

              {/* ── PRIVACIDADE ── */}
              {activeTab === 'privacidade' && (
                <>
                  <div>
                    <SectionTitle>Visibilidade para colegas</SectionTitle>
                    <div className="divide-y divide-slate-100 rounded-xl border border-slate-200 overflow-hidden">
                      <div className="px-4">
                        <Toggle
                          icon={Eye}
                          label="Mostrar status online"
                          description="Colegas podem ver quando você está ativo no sistema"
                          checked={prefs.mostrarStatusOnline}
                          onChange={v => set('mostrarStatusOnline', v)}
                        />
                      </div>
                      <div className="px-4">
                        <Toggle
                          icon={Calendar}
                          label="Compartilhar minha agenda"
                          description="Permite que colegas vejam sua disponibilidade"
                          checked={prefs.mostrarAgenda}
                          onChange={v => set('mostrarAgenda', v)}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-brand-mint/30 border border-brand-teal/20 rounded-xl space-y-2">
                    <p className="text-xs font-semibold text-brand-teal-dark uppercase tracking-wide">Resumo atual</p>
                    <div className="space-y-1.5">
                      {[
                        { label: 'Status online',  value: prefs.mostrarStatusOnline ? 'Visível para colegas' : 'Oculto',      icon: prefs.mostrarStatusOnline ? Eye    : EyeOff },
                        { label: 'Agenda',          value: prefs.mostrarAgenda       ? 'Compartilhada'        : 'Privada',     icon: prefs.mostrarAgenda       ? Eye    : EyeOff },
                      ].map(({ label, value, icon: Icon }) => (
                        <div key={label} className="flex items-center justify-between">
                          <span className="text-xs text-slate-600">{label}</span>
                          <div className="flex items-center gap-1">
                            <Icon className="w-3 h-3 text-brand-teal-dark" />
                            <span className="text-xs font-medium text-brand-teal-dark">{value}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50/60 flex-shrink-0">
              <button
                onClick={handleRestore}
                className={cn(
                  'flex items-center gap-1.5 px-4 py-2 text-xs rounded-xl transition-all',
                  restored
                    ? 'bg-brand-mint text-brand-teal-dark font-medium'
                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
                )}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                {restored ? 'Padrões restaurados!' : 'Restaurar padrões'}
              </button>
              <button
                onClick={handleSave}
                className={cn(
                  'flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-medium transition-all shadow-sm',
                  saved
                    ? 'bg-brand-green-dark text-white'
                    : 'bg-brand-green hover:bg-brand-green-dark text-white'
                )}
              >
                <Save className="w-4 h-4" />
                {saved ? 'Salvo!' : 'Salvar preferências'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
