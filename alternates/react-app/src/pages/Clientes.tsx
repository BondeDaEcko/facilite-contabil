import { useState } from 'react'
import { Search, Plus, MoreVertical, Building2, User, Phone, Mail, CheckCircle, Clock, AlertCircle } from 'lucide-react'
import { cn } from '../lib/utils'

const clientes = [
  { id: 1, nome: 'Empresa ABC Ltda', cnpj: '12.345.678/0001-90', regime: 'Lucro Presumido', responsavel: 'Ana Costa', status: 'ativo', tipo: 'PJ', pendencias: 2 },
  { id: 2, nome: 'Comércio XYZ ME', cnpj: '98.765.432/0001-10', regime: 'Simples Nacional', responsavel: 'Bruno Lima', status: 'ativo', tipo: 'PJ', pendencias: 0 },
  { id: 3, nome: 'José da Silva', cpf: '123.456.789-00', regime: 'IRPF', responsavel: 'Carla Souza', status: 'ativo', tipo: 'PF', pendencias: 1 },
  { id: 4, nome: 'Serviços Tech Ltda', cnpj: '55.444.333/0001-22', regime: 'Lucro Real', responsavel: 'Ana Costa', status: 'inadimplente', tipo: 'PJ', pendencias: 5 },
  { id: 5, nome: 'Padaria Dona Maria', cnpj: '11.222.333/0001-44', regime: 'Simples Nacional', responsavel: 'Bruno Lima', status: 'novo', tipo: 'PJ', pendencias: 0 },
  { id: 6, nome: 'MEI João Pereira', cpf: '999.888.777-66', regime: 'MEI', responsavel: 'Carla Souza', status: 'ativo', tipo: 'PF', pendencias: 0 },
]

const statusConfig: Record<string, { label: string; color: string; icon: typeof CheckCircle }> = {
  ativo: { label: 'Ativo', color: 'bg-brand-mint text-brand-teal-dark', icon: CheckCircle },
  inadimplente: { label: 'Inadimplente', color: 'bg-red-100 text-red-700', icon: AlertCircle },
  novo: { label: 'Novo', color: 'bg-[#EEF3FF] text-brand-blue', icon: Clock },
}

const regimeColors: Record<string, string> = {
  'Simples Nacional': 'bg-brand-mint text-brand-teal-dark',
  'Lucro Presumido': 'bg-[#EEF3FF] text-brand-blue',
  'Lucro Real': 'bg-amber-50 text-amber-700',
  'MEI': 'bg-brand-mint text-brand-green-dark',
  'IRPF': 'bg-slate-100 text-slate-700',
}

export function Clientes() {
  const [search, setSearch] = useState('')
  const [filtroStatus, setFiltroStatus] = useState('todos')

  const filtrados = clientes.filter(c => {
    const matchSearch = c.nome.toLowerCase().includes(search.toLowerCase()) ||
      (c.cnpj || c.cpf || '').includes(search)
    const matchStatus = filtroStatus === 'todos' || c.status === filtroStatus
    return matchSearch && matchStatus
  })

  return (
    <div className="p-6 space-y-5 max-w-screen-xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Clientes</h1>
          <p className="text-sm text-slate-500 mt-0.5">{clientes.length} clientes cadastrados</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-green text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-green-dark transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Novo Cliente
        </button>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Buscar por nome, CNPJ ou CPF..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green bg-white"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {['todos', 'ativo', 'inadimplente', 'novo'].map(s => (
            <button
              key={s}
              onClick={() => setFiltroStatus(s)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-sm font-medium transition-colors capitalize',
                filtroStatus === s
                  ? 'bg-brand-green text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-brand-mint'
              )}
            >
              {s === 'todos' ? 'Todos' : statusConfig[s]?.label || s}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtrados.map(c => {
          const { label, color, icon: StatusIcon } = statusConfig[c.status] || statusConfig.ativo
          return (
            <div key={c.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 hover:shadow-md transition-shadow cursor-pointer group">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    'w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm',
                    c.tipo === 'PJ' ? 'bg-brand-teal-dark' : 'bg-brand-green'
                  )}>
                    {c.tipo === 'PJ' ? <Building2 className="w-5 h-5" /> : <User className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm group-hover:text-brand-teal-dark transition-colors">{c.nome}</p>
                    <p className="text-xs text-slate-500">{c.cnpj || c.cpf}</p>
                  </div>
                </div>
                <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-100 rounded-lg transition-all">
                  <MoreVertical className="w-4 h-4 text-slate-400" />
                </button>
              </div>

              <div className="space-y-2 mb-3">
                <div className="flex items-center justify-between">
                  <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', regimeColors[c.regime] || 'bg-slate-100 text-slate-600')}>
                    {c.regime}
                  </span>
                  <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full flex items-center gap-1', color)}>
                    <StatusIcon className="w-3 h-3" />
                    {label}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <User className="w-3 h-3" />
                  Resp: {c.responsavel}
                </div>
              </div>

              {c.pendencias > 0 && (
                <div className="flex items-center gap-1.5 bg-red-50 text-red-600 text-xs px-2.5 py-1.5 rounded-lg">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {c.pendencias} pendência{c.pendencias > 1 ? 's' : ''}
                </div>
              )}

              <div className="flex items-center gap-3 mt-3 pt-3 border-t border-slate-100">
                <button className="flex items-center gap-1 text-xs text-slate-400 hover:text-brand-teal-dark transition-colors">
                  <Phone className="w-3 h-3" />
                  Ligar
                </button>
                <button className="flex items-center gap-1 text-xs text-slate-400 hover:text-brand-teal-dark transition-colors">
                  <Mail className="w-3 h-3" />
                  E-mail
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
