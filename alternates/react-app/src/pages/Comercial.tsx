import { useState } from 'react'
import { Plus, ChevronRight } from 'lucide-react'
import { cn } from '../lib/utils'

const etapas = [
  { id: 'prospecto', label: 'Prospecto' },
  { id: 'contato', label: 'Em Contato' },
  { id: 'proposta', label: 'Proposta Enviada' },
  { id: 'negociacao', label: 'Em Negociação' },
  { id: 'ganho', label: 'Ganho' },
]

const leads = [
  { id: 1, nome: 'Restaurante Bom Sabor', contato: 'Maria Fernanda', valor: 'R$ 890/mês', etapa: 'proposta', origem: 'Indicação', data: '28/05' },
  { id: 2, nome: 'Auto Peças Irmãos', contato: 'Carlos Mendes', valor: 'R$ 1.200/mês', etapa: 'negociacao', origem: 'Site', data: '27/05' },
  { id: 3, nome: 'Clínica Dr. Paulo', contato: 'Paulo Saúde', valor: 'R$ 2.500/mês', etapa: 'contato', origem: 'Indicação', data: '25/05' },
  { id: 4, nome: 'Loja Fashion ME', contato: 'Juliana Moda', valor: 'R$ 750/mês', etapa: 'prospecto', origem: 'Google', data: '24/05' },
  { id: 5, nome: 'Transportes Rápido', contato: 'Roberto Trans', valor: 'R$ 1.800/mês', etapa: 'ganho', origem: 'Indicação', data: '20/05' },
  { id: 6, nome: 'Construtora Nova Era', contato: 'Marcos Obra', valor: 'R$ 3.200/mês', etapa: 'proposta', origem: 'LinkedIn', data: '22/05' },
]

const etapaCard: Record<string, string> = {
  prospecto: 'border-slate-200 bg-slate-50',
  contato: 'border-brand-teal/30 bg-brand-mint',
  proposta: 'border-brand-blue/30 bg-[#EEF3FF]',
  negociacao: 'border-amber-200 bg-amber-50',
  ganho: 'border-brand-green/40 bg-[#f0fdf6]',
}

const etapaBadge: Record<string, string> = {
  prospecto: 'bg-slate-100 text-slate-700',
  contato: 'bg-brand-mint text-brand-teal-dark',
  proposta: 'bg-[#EEF3FF] text-brand-blue',
  negociacao: 'bg-amber-100 text-amber-700',
  ganho: 'bg-[#dcfce7] text-brand-green-dark',
}

export function Comercial() {
  const [view, setView] = useState<'kanban' | 'lista'>('kanban')

  return (
    <div className="p-6 space-y-5 max-w-screen-xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Comercial</h1>
          <p className="text-sm text-slate-500 mt-0.5">Pipeline de novos clientes</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-slate-100 rounded-xl p-1">
            {(['kanban', 'lista'] as const).map(v => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={cn('px-3 py-1 rounded-lg text-sm font-medium transition-colors capitalize', view === v ? 'bg-white shadow-sm text-slate-900' : 'text-slate-500')}
              >
                {v === 'kanban' ? 'Kanban' : 'Lista'}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 bg-brand-green text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-green-dark transition-colors shadow-sm">
            <Plus className="w-4 h-4" />
            Novo Lead
          </button>
        </div>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total de Leads', value: '23', bg: 'bg-brand-mint', text: 'text-brand-teal-dark' },
          { label: 'Em Negociação', value: '8', bg: 'bg-amber-50', text: 'text-amber-700' },
          { label: 'Ganhos no mês', value: '5', bg: 'bg-[#f0fdf6]', text: 'text-brand-green-dark' },
          { label: 'Receita potencial', value: 'R$ 18.4k', bg: 'bg-[#EEF3FF]', text: 'text-brand-blue' },
        ].map(({ label, value, bg, text }) => (
          <div key={label} className={`rounded-xl border border-slate-200 p-4 shadow-sm ${bg}`}>
            <p className="text-xs text-slate-500 font-medium">{label}</p>
            <p className={`text-2xl font-bold mt-1 ${text}`}>{value}</p>
          </div>
        ))}
      </div>

      {view === 'kanban' ? (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {etapas.map(etapa => {
            const etapaLeads = leads.filter(l => l.etapa === etapa.id)
            return (
              <div key={etapa.id} className="flex-shrink-0 w-64">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-semibold text-slate-700">{etapa.label}</h3>
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-medium">{etapaLeads.length}</span>
                </div>
                <div className="space-y-2">
                  {etapaLeads.map(lead => (
                    <div key={lead.id} className={cn('p-3 rounded-xl border cursor-pointer hover:shadow-sm transition-shadow', etapaCard[lead.etapa])}>
                      <p className="font-semibold text-sm text-slate-900">{lead.nome}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{lead.contato}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs font-semibold text-brand-green-dark">{lead.valor}</span>
                        <span className="text-xs text-slate-400">{lead.data}</span>
                      </div>
                      <div className="mt-2">
                        <span className="text-xs bg-white/70 text-slate-600 px-2 py-0.5 rounded-full">{lead.origem}</span>
                      </div>
                    </div>
                  ))}
                  <button className="w-full py-2 text-xs text-slate-400 hover:text-brand-teal-dark border border-dashed border-slate-200 hover:border-brand-teal/40 rounded-xl transition-colors flex items-center justify-center gap-1">
                    <Plus className="w-3 h-3" /> Adicionar
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                {['Empresa', 'Contato', 'Valor', 'Etapa', 'Origem', 'Data', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {leads.map(lead => (
                <tr key={lead.id} className="hover:bg-brand-mint/30 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-900">{lead.nome}</td>
                  <td className="px-4 py-3 text-slate-500">{lead.contato}</td>
                  <td className="px-4 py-3 font-semibold text-brand-green-dark">{lead.valor}</td>
                  <td className="px-4 py-3">
                    <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium', etapaBadge[lead.etapa])}>
                      {etapas.find(e => e.id === lead.etapa)?.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-500">{lead.origem}</td>
                  <td className="px-4 py-3 text-slate-400">{lead.data}</td>
                  <td className="px-4 py-3">
                    <button className="text-brand-teal-dark hover:underline text-xs flex items-center gap-0.5">
                      Ver <ChevronRight className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
