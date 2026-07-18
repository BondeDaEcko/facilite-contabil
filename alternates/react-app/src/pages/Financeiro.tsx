import { DollarSign, TrendingUp, AlertCircle, Plus, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { cn } from '../lib/utils'

const receitasMes = [
  { cliente: 'Empresa ABC Ltda', valor: 2800, status: 'pago', vencimento: '05/06' },
  { cliente: 'Comércio XYZ ME', valor: 1200, status: 'pago', vencimento: '05/06' },
  { cliente: 'Serviços Tech Ltda', valor: 3200, status: 'inadimplente', vencimento: '05/05' },
  { cliente: 'Padaria Dona Maria', valor: 890, status: 'pendente', vencimento: '10/06' },
  { cliente: 'MEI João Pereira', valor: 350, status: 'pendente', vencimento: '10/06' },
  { cliente: 'Clínica Dr. Paulo', valor: 2500, status: 'pago', vencimento: '01/06' },
]

const statusConfig: Record<string, { label: string; color: string }> = {
  pago:         { label: 'Pago',         color: 'bg-[#f0fdf6] text-brand-green-dark' },
  pendente:     { label: 'Pendente',     color: 'bg-amber-100 text-amber-700' },
  inadimplente: { label: 'Inadimplente', color: 'bg-red-100 text-red-700' },
}

const totalRecebido    = receitasMes.filter(r => r.status === 'pago').reduce((s, r) => s + r.valor, 0)
const totalPendente    = receitasMes.filter(r => r.status === 'pendente').reduce((s, r) => s + r.valor, 0)
const totalInadimplente = receitasMes.filter(r => r.status === 'inadimplente').reduce((s, r) => s + r.valor, 0)

function fmt(v: number) {
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function Financeiro() {
  return (
    <div className="p-6 space-y-6 max-w-screen-xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Financeiro</h1>
          <p className="text-sm text-slate-500 mt-0.5">Receitas, pagamentos e inadimplência</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-green text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-green-dark transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Nova Cobrança
        </button>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-500">Receita recebida</span>
            <div className="w-8 h-8 bg-brand-mint rounded-xl flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-brand-green-dark" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900">{fmt(totalRecebido)}</p>
          <div className="flex items-center gap-1 mt-1">
            <ArrowUpRight className="w-3.5 h-3.5 text-brand-green" />
            <span className="text-xs text-brand-green-dark font-medium">+8,2% vs. maio</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-500">A receber</span>
            <div className="w-8 h-8 bg-amber-50 rounded-xl flex items-center justify-center">
              <DollarSign className="w-4 h-4 text-amber-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900">{fmt(totalPendente)}</p>
          <p className="text-xs text-slate-400 mt-1">{receitasMes.filter(r => r.status === 'pendente').length} cobranças pendentes</p>
        </div>

        <div className="bg-white rounded-2xl border border-red-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-slate-500">Inadimplência</span>
            <div className="w-8 h-8 bg-red-50 rounded-xl flex items-center justify-center">
              <AlertCircle className="w-4 h-4 text-red-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-red-600">{fmt(totalInadimplente)}</p>
          <div className="flex items-center gap-1 mt-1">
            <ArrowDownRight className="w-3.5 h-3.5 text-red-500" />
            <span className="text-xs text-red-600 font-medium">{receitasMes.filter(r => r.status === 'inadimplente').length} clientes inadimplentes</span>
          </div>
        </div>
      </div>

      {/* Tabela */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">Honorários — Junho 2026</h2>
          <button className="text-xs text-brand-teal-dark hover:underline">Exportar</button>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              {['Cliente', 'Valor', 'Vencimento', 'Status', 'Ação'].map(h => (
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {receitasMes.map((r, i) => {
              const { label, color } = statusConfig[r.status]
              return (
                <tr key={i} className="hover:bg-brand-mint/20 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-900">{r.cliente}</td>
                  <td className="px-4 py-3 font-semibold text-slate-900">{fmt(r.valor)}</td>
                  <td className="px-4 py-3 text-slate-500">{r.vencimento}</td>
                  <td className="px-4 py-3">
                    <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', color)}>{label}</span>
                  </td>
                  <td className="px-4 py-3">
                    {r.status !== 'pago' && (
                      <button className="text-xs text-brand-teal-dark hover:underline">
                        {r.status === 'inadimplente' ? 'Cobrar' : 'Registrar pagamento'}
                      </button>
                    )}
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
