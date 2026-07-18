import { CheckCircle, Circle, Clock, AlertCircle, ChevronDown, ChevronRight, Plus } from 'lucide-react'
import { useState } from 'react'
import { cn } from '../lib/utils'

const clientes = [
  {
    id: 1,
    nome: 'Padaria Dona Maria',
    inicio: '01/06/2026',
    prazo: '30/06/2026',
    responsavel: 'Ana Costa',
    progresso: 35,
    etapas: [
      { nome: 'Coleta de documentos', status: 'concluida' },
      { nome: 'Cadastro no sistema', status: 'concluida' },
      { nome: 'Análise tributária', status: 'em_andamento' },
      { nome: 'Abertura de empresa', status: 'pendente' },
      { nome: 'Configuração MEI/Simples', status: 'pendente' },
      { nome: 'Treinamento do portal', status: 'pendente' },
    ],
  },
  {
    id: 2,
    nome: 'Restaurante Bom Sabor',
    inicio: '15/05/2026',
    prazo: '15/06/2026',
    responsavel: 'Bruno Lima',
    progresso: 70,
    etapas: [
      { nome: 'Coleta de documentos', status: 'concluida' },
      { nome: 'Cadastro no sistema', status: 'concluida' },
      { nome: 'Análise tributária', status: 'concluida' },
      { nome: 'Configuração Simples Nacional', status: 'concluida' },
      { nome: 'Migração contábil', status: 'em_andamento' },
      { nome: 'Treinamento do portal', status: 'pendente' },
    ],
  },
]

const statusConfig = {
  concluida: { icon: CheckCircle, color: 'text-brand-green', bg: 'bg-brand-mint border-brand-teal/20' },
  em_andamento: { icon: Clock, color: 'text-brand-blue', bg: 'bg-[#EEF3FF] border-brand-blue/20' },
  pendente: { icon: Circle, color: 'text-slate-300', bg: 'bg-slate-50 border-slate-200' },
  bloqueada: { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50 border-red-200' },
}

export function Implantacao() {
  const [expanded, setExpanded] = useState<number | null>(1)

  return (
    <div className="p-6 space-y-5 max-w-screen-xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Implantação</h1>
          <p className="text-sm text-slate-500 mt-0.5">Onboarding de novos clientes</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-green text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-green-dark transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Iniciar Implantação
        </button>
      </div>

      {/* Resumo */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Em implantação', value: '4', color: 'text-brand-teal-dark', bg: 'bg-brand-mint' },
          { label: 'Atrasadas', value: '1', color: 'text-red-600', bg: 'bg-red-50' },
          { label: 'Concluídas no mês', value: '3', color: 'text-brand-green-dark', bg: 'bg-[#f0fdf6]' },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`${bg} rounded-xl border border-slate-200 p-4 shadow-sm text-center`}>
            <p className={cn('text-3xl font-bold', color)}>{value}</p>
            <p className="text-sm text-slate-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Lista */}
      <div className="space-y-3">
        {clientes.map(cliente => {
          const isExpanded = expanded === cliente.id
          const concluidas = cliente.etapas.filter(e => e.status === 'concluida').length
          return (
            <div key={cliente.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <button
                className="w-full flex items-center gap-4 p-5 hover:bg-brand-mint/30 transition-colors"
                onClick={() => setExpanded(isExpanded ? null : cliente.id)}
              >
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-3 mb-2">
                    <p className="font-semibold text-slate-900">{cliente.nome}</p>
                    <span className="text-xs text-slate-500">Resp: {cliente.responsavel}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex-1 max-w-xs">
                      <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                        <span>{concluidas}/{cliente.etapas.length} etapas</span>
                        <span>{cliente.progresso}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-brand-green rounded-full transition-all"
                          style={{ width: `${cliente.progresso}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-xs text-slate-500">Prazo: {cliente.prazo}</div>
                  </div>
                </div>
                {isExpanded ? <ChevronDown className="w-4 h-4 text-slate-400" /> : <ChevronRight className="w-4 h-4 text-slate-400" />}
              </button>

              {isExpanded && (
                <div className="px-5 pb-5 border-t border-slate-100">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
                    {cliente.etapas.map((etapa, i) => {
                      const { icon: Icon, color, bg } = statusConfig[etapa.status as keyof typeof statusConfig]
                      return (
                        <div key={i} className={cn('flex items-center gap-3 p-3 rounded-xl border', bg)}>
                          <Icon className={cn('w-4 h-4 flex-shrink-0', color)} />
                          <span className="text-sm text-slate-700">{etapa.nome}</span>
                          {etapa.status === 'em_andamento' && (
                            <span className="ml-auto text-xs bg-brand-mint text-brand-teal-dark px-2 py-0.5 rounded-full font-medium">Em andamento</span>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
