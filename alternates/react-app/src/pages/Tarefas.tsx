import { useState } from 'react'
import { CheckSquare, Plus, Search, Clock, AlertCircle, User } from 'lucide-react'
import { cn } from '../lib/utils'

const tarefas = [
  { id: 1, titulo: 'Envio DCTF — Empresa ABC', depto: 'Fiscal', responsavel: 'Ana Costa', prazo: '01/06', status: 'atrasada', prioridade: 'alta', cliente: 'Empresa ABC Ltda' },
  { id: 2, titulo: 'Folha de Pagamento — Junho', depto: 'Pessoal', responsavel: 'Carla Souza', prazo: '05/06', status: 'em_andamento', prioridade: 'alta', cliente: 'Múltiplos clientes' },
  { id: 3, titulo: 'Balancete Maio — Comércio XYZ', depto: 'Contábil', responsavel: 'Bruno Lima', prazo: '10/06', status: 'pendente', prioridade: 'media', cliente: 'Comércio XYZ' },
  { id: 4, titulo: 'SPED EFD-Contribuições', depto: 'Fiscal', responsavel: 'Ana Costa', prazo: '15/06', status: 'pendente', prioridade: 'media', cliente: 'Serviços Tech Ltda' },
  { id: 5, titulo: 'Alteração Contratual — ME Silva', depto: 'Societário', responsavel: 'Daniel Rocha', prazo: '08/06', status: 'em_andamento', prioridade: 'baixa', cliente: 'ME Silva' },
  { id: 6, titulo: 'REINF — Escritório', depto: 'Fiscal', responsavel: 'Ana Costa', prazo: '15/06', status: 'pendente', prioridade: 'alta', cliente: 'Múltiplos' },
  { id: 7, titulo: 'Declaração IRPF — José Silva', depto: 'Contábil', responsavel: 'Bruno Lima', prazo: '30/06', status: 'concluida', prioridade: 'media', cliente: 'José da Silva' },
  { id: 8, titulo: 'Abertura de empresa — Bom Sabor', depto: 'Legalização', responsavel: 'Elisa Martins', prazo: '20/06', status: 'pendente', prioridade: 'alta', cliente: 'Restaurante Bom Sabor' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  atrasada:     { label: 'Atrasada',      color: 'bg-red-100 text-red-700' },
  em_andamento: { label: 'Em andamento',  color: 'bg-brand-mint text-brand-teal-dark' },
  pendente:     { label: 'Pendente',      color: 'bg-amber-100 text-amber-700' },
  concluida:    { label: 'Concluída',     color: 'bg-[#f0fdf6] text-brand-green-dark' },
}

const priorColors: Record<string, string> = {
  alta:  'text-red-500',
  media: 'text-amber-500',
  baixa: 'text-brand-teal',
}

const deptoColors: Record<string, string> = {
  Fiscal:      'bg-brand-mint text-brand-teal-dark',
  Contábil:    'bg-[#f0fdf6] text-brand-green-dark',
  Pessoal:     'bg-[#EEF3FF] text-brand-blue',
  Societário:  'bg-amber-50 text-amber-700',
  Legalização: 'bg-brand-mint text-brand-teal-dark',
}

export function Tarefas() {
  const [search, setSearch] = useState('')
  const [filtroStatus, setFiltroStatus] = useState('todos')

  const filtradas = tarefas.filter(t => {
    const matchSearch = t.titulo.toLowerCase().includes(search.toLowerCase()) || t.cliente.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filtroStatus === 'todos' || t.status === filtroStatus
    return matchSearch && matchStatus
  })

  const counts = {
    atrasada:     tarefas.filter(t => t.status === 'atrasada').length,
    em_andamento: tarefas.filter(t => t.status === 'em_andamento').length,
    pendente:     tarefas.filter(t => t.status === 'pendente').length,
    concluida:    tarefas.filter(t => t.status === 'concluida').length,
  }

  return (
    <div className="p-6 space-y-5 max-w-screen-xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Tarefas</h1>
          <p className="text-sm text-slate-500 mt-0.5">{tarefas.length} tarefas no total</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-green text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-green-dark transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Nova Tarefa
        </button>
      </div>

      {/* Resumo */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { status: 'atrasada',     label: 'Atrasadas',     color: 'text-red-600',           bg: 'bg-red-50 border-red-200' },
          { status: 'em_andamento', label: 'Em andamento',  color: 'text-brand-teal-dark',   bg: 'bg-brand-mint border-brand-teal/30' },
          { status: 'pendente',     label: 'Pendentes',     color: 'text-amber-600',          bg: 'bg-amber-50 border-amber-200' },
          { status: 'concluida',    label: 'Concluídas',    color: 'text-brand-green-dark',  bg: 'bg-[#f0fdf6] border-brand-green/30' },
        ].map(({ status, label, color, bg }) => (
          <button
            key={status}
            onClick={() => setFiltroStatus(filtroStatus === status ? 'todos' : status)}
            className={cn('p-4 rounded-xl border text-center transition-all hover:shadow-sm', bg, filtroStatus === status && 'ring-2 ring-offset-1 ring-brand-green')}
          >
            <p className={cn('text-2xl font-bold', color)}>{counts[status as keyof typeof counts]}</p>
            <p className="text-xs text-slate-600 mt-0.5">{label}</p>
          </button>
        ))}
      </div>

      {/* Busca */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Buscar tarefa ou cliente..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green bg-white"
        />
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              {['Tarefa', 'Cliente', 'Departamento', 'Responsável', 'Prazo', 'Status', ''].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtradas.map(t => {
              const { label, color } = statusConfig[t.status]
              return (
                <tr key={t.id} className="hover:bg-brand-mint/20 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <AlertCircle className={cn('w-3.5 h-3.5', priorColors[t.prioridade])} />
                      <span className="font-medium text-slate-900">{t.titulo}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-slate-500 text-xs">{t.cliente}</td>
                  <td className="px-4 py-3">
                    <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', deptoColors[t.depto] || 'bg-slate-100 text-slate-600')}>
                      {t.depto}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <div className="w-6 h-6 bg-brand-mint rounded-full flex items-center justify-center">
                        <User className="w-3 h-3 text-brand-teal-dark" />
                      </div>
                      <span className="text-slate-600 text-xs">{t.responsavel}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1 text-xs">
                      <Clock className={cn('w-3 h-3', t.status === 'atrasada' ? 'text-red-500' : 'text-slate-400')} />
                      <span className={t.status === 'atrasada' ? 'text-red-600 font-semibold' : 'text-slate-500'}>{t.prazo}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', color)}>{label}</span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="p-1.5 hover:bg-brand-mint rounded-lg transition-colors">
                      <CheckSquare className="w-4 h-4 text-brand-teal-dark" />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
