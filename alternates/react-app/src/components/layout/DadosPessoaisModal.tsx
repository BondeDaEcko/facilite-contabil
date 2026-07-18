import { useState, useRef } from 'react'
import {
  X, Camera, User, Mail, Phone, Smartphone, Calendar, CreditCard,
  Building2, Briefcase, Save, ChevronDown,
  LayoutDashboard, Users, TrendingUp, Rocket, CheckSquare,
  Globe, UserCircle, DollarSign, BarChart3, Brain,
  Check, Minus, ShieldCheck, Eye, Plus, Pencil, Trash2, Download,
} from 'lucide-react'
import { cn } from '../../lib/utils'

interface DadosPessoaisModalProps {
  onClose: () => void
}

const departamentos = ['Fiscal', 'Contábil', 'Pessoal / DP', 'Societário', 'Legalização', 'Administrativo', 'Diretoria']
const cargos = ['Sócio / Diretor', 'Gerente', 'Supervisor', 'Contador', 'Analista Sênior', 'Analista Pleno', 'Analista Júnior', 'Assistente', 'Estagiário']
const generos = ['Masculino', 'Feminino', 'Prefiro não informar']

// ─── Permissões ───────────────────────────────────────────────────────────────

type Acao = 'visualizar' | 'criar' | 'editar' | 'excluir' | 'exportar'

interface ModuloPermissao {
  modulo: string
  icon: React.ElementType
  grupo: string
  permissoes: Record<Acao, boolean>
}

const ACOES: { id: Acao; label: string; icon: React.ElementType }[] = [
  { id: 'visualizar', label: 'Ver',      icon: Eye      },
  { id: 'criar',      label: 'Criar',    icon: Plus     },
  { id: 'editar',     label: 'Editar',   icon: Pencil   },
  { id: 'excluir',    label: 'Excluir',  icon: Trash2   },
  { id: 'exportar',   label: 'Exportar', icon: Download },
]

const todos: Record<Acao, boolean> = { visualizar: true, criar: true, editar: true, excluir: true, exportar: true }
const soLeitura: Record<Acao, boolean> = { visualizar: true, criar: false, editar: false, excluir: false, exportar: true }
const semExcluir: Record<Acao, boolean> = { visualizar: true, criar: true, editar: true, excluir: false, exportar: true }

const modulosPermissao: ModuloPermissao[] = [
  { modulo: 'Dashboard',           icon: LayoutDashboard, grupo: 'Operacional', permissoes: soLeitura },
  { modulo: 'Clientes',            icon: Users,           grupo: 'Operacional', permissoes: todos },
  { modulo: 'Comercial',           icon: TrendingUp,      grupo: 'Operacional', permissoes: todos },
  { modulo: 'Implantação',         icon: Rocket,          grupo: 'Operacional', permissoes: todos },
  { modulo: 'Departamentos',       icon: Building2,       grupo: 'Operacional', permissoes: semExcluir },
  { modulo: 'Tarefas',             icon: CheckSquare,     grupo: 'Operacional', permissoes: todos },
  { modulo: 'Portal do Cliente',   icon: Globe,           grupo: 'Portais',     permissoes: semExcluir },
  { modulo: 'Portal do Funcionário', icon: UserCircle,    grupo: 'Portais',     permissoes: soLeitura },
  { modulo: 'Financeiro',          icon: DollarSign,      grupo: 'Gestão',      permissoes: todos },
  { modulo: 'Gestão',              icon: BarChart3,       grupo: 'Gestão',      permissoes: soLeitura },
  { modulo: 'Central de Inteligência', icon: Brain,       grupo: 'Gestão',      permissoes: soLeitura },
]

const nivelLabel: Record<string, { label: string; cor: string; descricao: string }> = {
  admin:    { label: 'Administrador', cor: 'bg-brand-green text-white',          descricao: 'Acesso total ao sistema' },
  gerente:  { label: 'Gerente',       cor: 'bg-brand-teal text-white',           descricao: 'Acesso operacional completo' },
  analista: { label: 'Analista',      cor: 'bg-brand-blue text-white',           descricao: 'Acesso limitado por departamento' },
  leitura:  { label: 'Somente Leitura', cor: 'bg-slate-200 text-slate-700',      descricao: 'Apenas visualização' },
}

interface FormData {
  nomeCompleto: string
  cpf: string
  dataNascimento: string
  genero: string
  email: string
  emailPessoal: string
  telefone: string
  celular: string
  cargo: string
  departamento: string
  dataAdmissao: string
  cep: string
  logradouro: string
  numero: string
  complemento: string
  bairro: string
  cidade: string
  estado: string
}

const initialForm: FormData = {
  nomeCompleto: 'Vanessa Alves',
  cpf: '123.456.789-00',
  dataNascimento: '1990-05-15',
  genero: 'Feminino',
  email: 'vanessa@escritorio.com.br',
  emailPessoal: '',
  telefone: '',
  celular: '(31) 99999-0000',
  cargo: 'Sócio / Diretor',
  departamento: 'Administrativo',
  dataAdmissao: '2018-03-01',
  cep: '',
  logradouro: '',
  numero: '',
  complemento: '',
  bairro: '',
  cidade: '',
  estado: '',
}

// ─── Painel de Permissões ─────────────────────────────────────────────────────

function CelulaPermissao({ ativo }: { ativo: boolean }) {
  return (
    <div className="flex items-center justify-center">
      {ativo ? (
        <div className="w-5 h-5 rounded-full bg-brand-green flex items-center justify-center">
          <Check className="w-3 h-3 text-white" strokeWidth={3} />
        </div>
      ) : (
        <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center">
          <Minus className="w-3 h-3 text-slate-300" strokeWidth={3} />
        </div>
      )}
    </div>
  )
}

function PainelPermissoes({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const nivel = nivelLabel['admin']
  const grupos = [...new Set(modulosPermissao.map(m => m.grupo))]

  return (
    <div className="rounded-xl border border-slate-200 overflow-hidden">
      {/* Header clicável */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 px-4 py-3 bg-slate-50 hover:bg-brand-mint/30 transition-colors border-b border-slate-100"
      >
        <div className="w-7 h-7 bg-brand-teal-dark rounded-lg flex items-center justify-center flex-shrink-0">
          <ShieldCheck className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1 text-left">
          <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Nível de acesso</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={cn('text-xs font-bold px-2 py-0.5 rounded-full', nivel.cor)}>
              {nivel.label}
            </span>
            <span className="text-xs text-slate-400">{nivel.descricao}</span>
          </div>
        </div>
        <ChevronDown className={cn('w-4 h-4 text-slate-400 transition-transform duration-200 flex-shrink-0', open && 'rotate-180')} />
      </button>

      {/* Tabela de permissões */}
      {open && (
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-4 py-2.5 text-left font-semibold text-slate-500 w-44">Módulo</th>
                {ACOES.map(({ id, label, icon: Icon }) => (
                  <th key={id} className="px-2 py-2.5 text-center font-semibold text-slate-500 w-16">
                    <div className="flex flex-col items-center gap-0.5">
                      <Icon className="w-3.5 h-3.5 text-slate-400" />
                      <span>{label}</span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {grupos.map(grupo => (
                <>
                  {/* Separador de grupo */}
                  <tr key={`grupo-${grupo}`} className="bg-brand-mint/20">
                    <td colSpan={6} className="px-4 py-1.5">
                      <span className="text-xs font-semibold text-brand-teal-dark uppercase tracking-wider">
                        {grupo}
                      </span>
                    </td>
                  </tr>
                  {modulosPermissao
                    .filter(m => m.grupo === grupo)
                    .map(({ modulo, icon: Icon, permissoes }) => (
                      <tr
                        key={modulo}
                        className="border-b border-slate-50 hover:bg-brand-mint/10 transition-colors"
                      >
                        <td className="px-4 py-2.5">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-md bg-slate-100 flex items-center justify-center flex-shrink-0">
                              <Icon className="w-3.5 h-3.5 text-slate-500" />
                            </div>
                            <span className="font-medium text-slate-700 whitespace-nowrap">{modulo}</span>
                          </div>
                        </td>
                        {ACOES.map(({ id }) => (
                          <td key={id} className="px-2 py-2.5">
                            <CelulaPermissao ativo={permissoes[id]} />
                          </td>
                        ))}
                      </tr>
                    ))}
                </>
              ))}
            </tbody>
          </table>

          {/* Legenda */}
          <div className="flex items-center gap-5 px-4 py-3 bg-slate-50 border-t border-slate-100">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded-full bg-brand-green flex items-center justify-center">
                <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
              </div>
              <span className="text-xs text-slate-500">Permitido</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded-full bg-slate-100 flex items-center justify-center">
                <Minus className="w-2.5 h-2.5 text-slate-300" strokeWidth={3} />
              </div>
              <span className="text-xs text-slate-500">Sem acesso</span>
            </div>
            <span className="text-xs text-slate-400 ml-auto">
              Gerencie permissões em <span className="text-brand-teal-dark font-medium">Configurações → Permissões</span>
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Field helper ─────────────────────────────────────────────────────────────

function Field({
  label, required, children, className,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-col gap-1', className)}>
      <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  )
}

const inputCls = 'w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent bg-white placeholder:text-slate-300 transition-shadow'
const selectCls = `${inputCls} cursor-pointer`

type Tab = 'pessoais' | 'contato' | 'profissional' | 'endereco'

const tabs: { id: Tab; label: string }[] = [
  { id: 'pessoais',    label: 'Dados Pessoais'   },
  { id: 'contato',     label: 'Contato'           },
  { id: 'profissional',label: 'Dados Profissionais'},
  { id: 'endereco',    label: 'Endereço'           },
]

export function DadosPessoaisModal({ onClose }: DadosPessoaisModalProps) {
  const [form, setForm] = useState<FormData>(initialForm)
  const [activeTab, setActiveTab] = useState<Tab>('pessoais')
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const [saved, setSaved] = useState(false)
  const [showPermissoes, setShowPermissoes] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [field]: e.target.value }))

  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) setAvatarUrl(URL.createObjectURL(file))
  }

  function formatCPF(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 11)
    return digits
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
  }

  function formatPhone(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 11)
    if (digits.length <= 10)
      return digits.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3')
    return digits.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
  }

  function handleSave() {
    setSaved(true)
    setTimeout(() => { setSaved(false); onClose() }, 1200)
  }

  const initials = form.nomeCompleto
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(n => n[0])
    .join('')
    .toUpperCase()

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="pointer-events-auto bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col overflow-hidden"
          style={{ maxHeight: '90vh' }}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #C8EEE9 0%, #f0fdf8 100%)' }}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-brand-teal-dark rounded-xl flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900 text-base">Dados Pessoais</h2>
                <p className="text-xs text-slate-500">Perfil do usuário</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-white/70 rounded-xl transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Avatar + nome (sempre visível) */}
          <div className="flex items-center gap-5 px-6 py-4 border-b border-slate-100 bg-slate-50/60 flex-shrink-0">
            <div className="relative flex-shrink-0">
              <div
                onClick={() => fileRef.current?.click()}
                className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl cursor-pointer ring-2 ring-brand-green ring-offset-2 hover:opacity-90 transition-opacity overflow-hidden"
                style={{ background: avatarUrl ? undefined : 'linear-gradient(135deg, #1B7878, #2DBD82)' }}
              >
                {avatarUrl
                  ? <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                  : initials}
              </div>
              <button
                onClick={() => fileRef.current?.click()}
                className="absolute -bottom-0.5 -right-0.5 w-6 h-6 bg-brand-green rounded-full flex items-center justify-center shadow-md hover:bg-brand-green-dark transition-colors"
              >
                <Camera className="w-3 h-3 text-white" />
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </div>
            <div>
              <p className="font-semibold text-slate-900">{form.nomeCompleto || 'Sem nome'}</p>
              <p className="text-sm text-slate-500">{form.email}</p>
              <span className="mt-1 inline-flex text-xs bg-brand-mint text-brand-teal-dark font-medium px-2 py-0.5 rounded-full">
                {form.cargo || 'Sem cargo'}
              </span>
            </div>
          </div>

          {/* Abas */}
          <div className="flex border-b border-slate-100 bg-white flex-shrink-0 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex-shrink-0 px-5 py-3 text-sm font-medium transition-colors border-b-2 -mb-px',
                  activeTab === tab.id
                    ? 'text-brand-teal-dark border-brand-green'
                    : 'text-slate-500 border-transparent hover:text-slate-700 hover:border-slate-200'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Conteúdo das abas */}
          <div className="flex-1 overflow-y-auto px-6 py-5">

            {/* ── DADOS PESSOAIS ── */}
            {activeTab === 'pessoais' && (
              <div className="space-y-4">
                <Field label="Nome completo" required>
                  <input
                    className={inputCls}
                    placeholder="Ex.: Vanessa Alves Santos"
                    value={form.nomeCompleto}
                    onChange={set('nomeCompleto')}
                  />
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="CPF" required>
                    <div className="relative">
                      <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                      <input
                        className={cn(inputCls, 'pl-9')}
                        placeholder="000.000.000-00"
                        value={form.cpf}
                        onChange={e => setForm(p => ({ ...p, cpf: formatCPF(e.target.value) }))}
                      />
                    </div>
                  </Field>

                  <Field label="Data de nascimento">
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                      <input
                        type="date"
                        className={cn(inputCls, 'pl-9')}
                        value={form.dataNascimento}
                        onChange={set('dataNascimento')}
                      />
                    </div>
                  </Field>
                </div>

                <Field label="Gênero">
                  <select className={selectCls} value={form.genero} onChange={set('genero')}>
                    <option value="">Selecione</option>
                    {generos.map(g => <option key={g}>{g}</option>)}
                  </select>
                </Field>

                <div className="mt-2 p-3 bg-brand-mint/40 rounded-xl border border-brand-teal/20 text-xs text-brand-teal-dark flex items-start gap-2">
                  <span className="mt-0.5">ℹ️</span>
                  <span>Seus dados pessoais são protegidos conforme a LGPD e utilizados exclusivamente para fins internos do escritório.</span>
                </div>
              </div>
            )}

            {/* ── CONTATO ── */}
            {activeTab === 'contato' && (
              <div className="space-y-4">
                <Field label="E-mail profissional" required>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                    <input
                      type="email"
                      className={cn(inputCls, 'pl-9')}
                      placeholder="voce@escritorio.com.br"
                      value={form.email}
                      onChange={set('email')}
                    />
                  </div>
                </Field>

                <Field label="E-mail pessoal">
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                    <input
                      type="email"
                      className={cn(inputCls, 'pl-9')}
                      placeholder="voce@gmail.com"
                      value={form.emailPessoal}
                      onChange={set('emailPessoal')}
                    />
                  </div>
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Celular" required>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                      <input
                        className={cn(inputCls, 'pl-9')}
                        placeholder="(00) 00000-0000"
                        value={form.celular}
                        onChange={e => setForm(p => ({ ...p, celular: formatPhone(e.target.value) }))}
                      />
                    </div>
                  </Field>

                  <Field label="Telefone fixo">
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                      <input
                        className={cn(inputCls, 'pl-9')}
                        placeholder="(00) 0000-0000"
                        value={form.telefone}
                        onChange={e => setForm(p => ({ ...p, telefone: formatPhone(e.target.value) }))}
                      />
                    </div>
                  </Field>
                </div>
              </div>
            )}

            {/* ── DADOS PROFISSIONAIS ── */}
            {activeTab === 'profissional' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Cargo" required>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
                      <select className={cn(selectCls, 'pl-9')} value={form.cargo} onChange={set('cargo')}>
                        <option value="">Selecione</option>
                        {cargos.map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                  </Field>

                  <Field label="Departamento" required>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
                      <select className={cn(selectCls, 'pl-9')} value={form.departamento} onChange={set('departamento')}>
                        <option value="">Selecione</option>
                        {departamentos.map(d => <option key={d}>{d}</option>)}
                      </select>
                    </div>
                  </Field>
                </div>

                <Field label="Data de admissão">
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                    <input
                      type="date"
                      className={cn(inputCls, 'pl-9')}
                      value={form.dataAdmissao}
                      onChange={set('dataAdmissao')}
                    />
                  </div>
                </Field>

                {/* Painel de permissões */}
                <PainelPermissoes
                  open={showPermissoes}
                  onToggle={() => setShowPermissoes(v => !v)}
                />
              </div>
            )}

            {/* ── ENDEREÇO ── */}
            {activeTab === 'endereco' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="CEP" className="sm:col-span-1">
                    <input
                      className={inputCls}
                      placeholder="00000-000"
                      maxLength={9}
                      value={form.cep}
                      onChange={e => {
                        const v = e.target.value.replace(/\D/g, '').slice(0, 8)
                        setForm(p => ({ ...p, cep: v.replace(/(\d{5})(\d)/, '$1-$2') }))
                      }}
                    />
                  </Field>

                  <Field label="Logradouro" className="sm:col-span-2">
                    <input
                      className={inputCls}
                      placeholder="Rua, Avenida, Travessa..."
                      value={form.logradouro}
                      onChange={set('logradouro')}
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="Número">
                    <input className={inputCls} placeholder="Nº" value={form.numero} onChange={set('numero')} />
                  </Field>

                  <Field label="Complemento" className="sm:col-span-2">
                    <input
                      className={inputCls}
                      placeholder="Apto, Sala, Bloco..."
                      value={form.complemento}
                      onChange={set('complemento')}
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="Bairro">
                    <input className={inputCls} placeholder="Bairro" value={form.bairro} onChange={set('bairro')} />
                  </Field>
                  <Field label="Cidade">
                    <input className={inputCls} placeholder="Cidade" value={form.cidade} onChange={set('cidade')} />
                  </Field>
                  <Field label="Estado">
                    <select className={selectCls} value={form.estado} onChange={set('estado')}>
                      <option value="">UF</option>
                      {['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'].map(uf => (
                        <option key={uf}>{uf}</option>
                      ))}
                    </select>
                  </Field>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/60 flex-shrink-0">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Cancelar
            </button>

            <div className="flex items-center gap-2">
              {/* Indicador de abas */}
              <div className="flex items-center gap-1 mr-3">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      'w-2 h-2 rounded-full transition-all',
                      activeTab === tab.id ? 'bg-brand-green w-4' : 'bg-slate-200 hover:bg-slate-300'
                    )}
                  />
                ))}
              </div>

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
                {saved ? 'Salvo!' : 'Salvar alterações'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
