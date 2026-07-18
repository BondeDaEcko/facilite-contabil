import { useState } from 'react'
import { X, ChevronRight, ChevronLeft } from 'lucide-react'
import { cn } from '../../lib/utils'
import { useClienteStore, makeDefaultChecklist } from '../../store/clienteStore'
import { useEquipeStore } from '../../store/equipeStore'
import type { Cliente } from '../../types'

interface Props {
  onClose: () => void
}

const STEPS = ['Dados Pessoais', 'Contato', 'Endereço', 'Classificação']

const AREAS = ['Cível', 'Trabalhista', 'Criminal', 'Família', 'Previdenciário', 'Tributário', 'Empresarial', 'Outro']

const STATUS_OPTIONS: { value: Cliente['status']; label: string }[] = [
  { value: 'novo_contato', label: 'Novo Contato' },
  { value: 'aguardando_assistente', label: 'Aguardando Assistente' },
  { value: 'reuniao_agendada', label: 'Reunião Agendada' },
  { value: 'documentacao_pendente', label: 'Documentação Pendente' },
  { value: 'em_atendimento', label: 'Em Atendimento' },
  { value: 'proposta_enviada', label: 'Proposta Enviada' },
  { value: 'contrato_assinado', label: 'Contrato Assinado' },
  { value: 'ativo', label: 'Cliente Ativo' },
  { value: 'inativo', label: 'Inativo' },
]

function maskCPF(v: string) {
  return v.replace(/\D/g, '').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})/, '$1-$2').slice(0, 14)
}

const inputClass = 'w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white'
const labelClass = 'block text-xs font-medium text-slate-600 mb-1'

export function NovoClienteModal({ onClose }: Props) {
  const { addCliente } = useClienteStore()
  const { funcionarios } = useEquipeStore()

  const [step, setStep] = useState(0)
  const [form, setForm] = useState({
    nome: '', cpf: '', rg: '', dataNascimento: '', estadoCivil: '' as Cliente['estadoCivil'] | '',
    profissao: '', telefone: '', whatsapp: '', email: '',
    cep: '', rua: '', numero: '', complemento: '', bairro: '', cidade: '', estado: '',
    areaJuridica: '', origemCliente: '' as Cliente['origemCliente'] | '',
    responsavelId: '', status: 'novo_contato' as Cliente['status'], observacoes: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loadingCep, setLoadingCep] = useState(false)

  const set = (key: string, value: string) => setForm(f => ({ ...f, [key]: value }))

  async function handleCepBlur() {
    const cep = form.cep.replace(/\D/g, '')
    if (cep.length !== 8) return
    setLoadingCep(true)
    try {
      const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
      const data = await res.json()
      if (!data.erro) {
        setForm(f => ({ ...f, rua: data.logradouro || f.rua, bairro: data.bairro || f.bairro, cidade: data.localidade || f.cidade, estado: data.uf || f.estado }))
      }
    } catch { /* ignore */ }
    setLoadingCep(false)
  }

  function validate(): boolean {
    const e: Record<string, string> = {}
    if (step === 0) {
      if (!form.nome.trim()) e.nome = 'Nome é obrigatório'
      if (!form.cpf.trim()) e.cpf = 'CPF é obrigatório'
    }
    if (step === 1) {
      if (!form.telefone.trim()) e.telefone = 'Telefone é obrigatório'
      if (!form.email.trim()) e.email = 'E-mail é obrigatório'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleNext() {
    if (!validate()) return
    setStep(s => s + 1)
  }

  function handleSubmit() {
    if (!validate()) return
    const newId = `cl_${Date.now()}`
    const tipo: 'PF' | 'PJ' = form.cpf.includes('/') ? 'PJ' : 'PF'
    const cliente: Cliente = {
      id: newId,
      nome: form.nome,
      cpf: form.cpf,
      cpfCnpj: form.cpf,
      tipo,
      rg: form.rg || undefined,
      dataNascimento: form.dataNascimento ? new Date(form.dataNascimento) : undefined,
      estadoCivil: (form.estadoCivil as Cliente['estadoCivil']) || undefined,
      profissao: form.profissao || undefined,
      telefone: form.telefone,
      whatsapp: form.whatsapp || undefined,
      email: form.email,
      cep: form.cep || undefined,
      rua: form.rua || undefined,
      numero: form.numero || undefined,
      complemento: form.complemento || undefined,
      bairro: form.bairro || undefined,
      cidade: form.cidade || undefined,
      estado: form.estado || undefined,
      areaJuridica: form.areaJuridica || undefined,
      origemCliente: (form.origemCliente as Cliente['origemCliente']) || undefined,
      responsavelId: form.responsavelId || undefined,
      status: form.status,
      observacoes: form.observacoes || undefined,
      processosIds: [],
      checklist: makeDefaultChecklist(),
      atendimentos: [],
      reunioes: [],
      documentos: [],
      tarefas: [],
      lancamentos: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    addCliente(cliente)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-900">Novo Cliente</h2>
          <button onClick={onClose} className="p-1.5 hover:bg-slate-100 rounded-lg"><X className="w-4 h-4" /></button>
        </div>

        {/* Step indicator */}
        <div className="px-6 pt-4 pb-2">
          <div className="flex items-center gap-1">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-1 flex-1">
                <div className={cn('w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0',
                  i < step ? 'bg-blue-600 text-white' : i === step ? 'bg-blue-600 text-white ring-4 ring-blue-100' : 'bg-slate-200 text-slate-500'
                )}>{i < step ? '✓' : i + 1}</div>
                <span className={cn('text-xs hidden sm:block', i === step ? 'text-blue-700 font-semibold' : 'text-slate-400')}>{s}</span>
                {i < STEPS.length - 1 && <div className={cn('flex-1 h-0.5 mx-1', i < step ? 'bg-blue-600' : 'bg-slate-200')} />}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {step === 0 && (
            <>
              <div>
                <label className={labelClass}>Nome completo *</label>
                <input value={form.nome} onChange={e => set('nome', e.target.value)} className={cn(inputClass, errors.nome && 'border-red-400')} placeholder="Nome completo" />
                {errors.nome && <p className="text-xs text-red-500 mt-1">{errors.nome}</p>}
              </div>
              <div>
                <label className={labelClass}>CPF / CNPJ *</label>
                <input value={form.cpf} onChange={e => set('cpf', maskCPF(e.target.value))} className={cn(inputClass, errors.cpf && 'border-red-400')} placeholder="000.000.000-00" />
                {errors.cpf && <p className="text-xs text-red-500 mt-1">{errors.cpf}</p>}
              </div>
              <div>
                <label className={labelClass}>RG</label>
                <input value={form.rg} onChange={e => set('rg', e.target.value)} className={inputClass} placeholder="RG" />
              </div>
              <div>
                <label className={labelClass}>Data de nascimento</label>
                <input type="date" value={form.dataNascimento} onChange={e => set('dataNascimento', e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className={labelClass}>Estado civil</label>
                <select value={form.estadoCivil} onChange={e => set('estadoCivil', e.target.value)} className={inputClass}>
                  <option value="">Selecione</option>
                  <option value="solteiro">Solteiro</option>
                  <option value="casado">Casado</option>
                  <option value="divorciado">Divorciado</option>
                  <option value="viuvo">Viúvo</option>
                  <option value="uniao_estavel">União Estável</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Profissão</label>
                <input value={form.profissao} onChange={e => set('profissao', e.target.value)} className={inputClass} placeholder="Profissão" />
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <div>
                <label className={labelClass}>Telefone *</label>
                <input value={form.telefone} onChange={e => set('telefone', e.target.value)} className={cn(inputClass, errors.telefone && 'border-red-400')} placeholder="(11) 99999-9999" />
                {errors.telefone && <p className="text-xs text-red-500 mt-1">{errors.telefone}</p>}
              </div>
              <div>
                <label className={labelClass}>WhatsApp</label>
                <input value={form.whatsapp} onChange={e => set('whatsapp', e.target.value)} className={inputClass} placeholder="(11) 99999-9999" />
              </div>
              <div>
                <label className={labelClass}>E-mail *</label>
                <input type="email" value={form.email} onChange={e => set('email', e.target.value)} className={cn(inputClass, errors.email && 'border-red-400')} placeholder="email@exemplo.com" />
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <label className={labelClass}>CEP</label>
                <input value={form.cep} onChange={e => set('cep', e.target.value)} onBlur={handleCepBlur} className={inputClass} placeholder="00000-000" />
                {loadingCep && <p className="text-xs text-blue-500 mt-1">Buscando endereço...</p>}
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className={labelClass}>Rua</label>
                  <input value={form.rua} onChange={e => set('rua', e.target.value)} className={inputClass} placeholder="Rua" />
                </div>
                <div>
                  <label className={labelClass}>Número</label>
                  <input value={form.numero} onChange={e => set('numero', e.target.value)} className={inputClass} placeholder="Nº" />
                </div>
              </div>
              <div>
                <label className={labelClass}>Complemento</label>
                <input value={form.complemento} onChange={e => set('complemento', e.target.value)} className={inputClass} placeholder="Apto, sala, etc." />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className={labelClass}>Bairro</label>
                  <input value={form.bairro} onChange={e => set('bairro', e.target.value)} className={inputClass} placeholder="Bairro" />
                </div>
                <div>
                  <label className={labelClass}>Cidade</label>
                  <input value={form.cidade} onChange={e => set('cidade', e.target.value)} className={inputClass} placeholder="Cidade" />
                </div>
                <div>
                  <label className={labelClass}>Estado</label>
                  <input value={form.estado} onChange={e => set('estado', e.target.value)} className={inputClass} placeholder="UF" maxLength={2} />
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <div>
                <label className={labelClass}>Área Jurídica</label>
                <select value={form.areaJuridica} onChange={e => set('areaJuridica', e.target.value)} className={inputClass}>
                  <option value="">Selecione</option>
                  {AREAS.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Origem do cliente</label>
                <select value={form.origemCliente} onChange={e => set('origemCliente', e.target.value)} className={inputClass}>
                  <option value="">Selecione</option>
                  <option value="indicacao">Indicação</option>
                  <option value="google">Google</option>
                  <option value="instagram">Instagram</option>
                  <option value="linkedin">LinkedIn</option>
                  <option value="site">Site</option>
                  <option value="parceiro">Parceiro</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
              <div>
                <label className={labelClass}>Responsável</label>
                <select value={form.responsavelId} onChange={e => set('responsavelId', e.target.value)} className={inputClass}>
                  <option value="">Selecione</option>
                  {funcionarios.map(f => <option key={f.id} value={f.id}>{f.nome}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Status inicial</label>
                <select value={form.status} onChange={e => set('status', e.target.value)} className={inputClass}>
                  {STATUS_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                </select>
              </div>
              <div>
                <label className={labelClass}>Observações</label>
                <textarea value={form.observacoes} onChange={e => set('observacoes', e.target.value)} className={cn(inputClass, 'resize-none')} rows={3} placeholder="Observações sobre o cliente..." />
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 gap-3">
          <button
            onClick={step === 0 ? onClose : () => setStep(s => s - 1)}
            className="flex items-center gap-1 text-sm text-slate-600 hover:text-slate-900 px-4 py-2 rounded-xl hover:bg-slate-100"
          >
            {step > 0 && <ChevronLeft className="w-4 h-4" />}
            {step === 0 ? 'Cancelar' : 'Voltar'}
          </button>
          {step < STEPS.length - 1 ? (
            <button
              onClick={handleNext}
              className="flex items-center gap-1 text-sm font-medium bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700"
            >
              Próximo <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="text-sm font-medium bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700"
            >
              Criar Cliente
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
