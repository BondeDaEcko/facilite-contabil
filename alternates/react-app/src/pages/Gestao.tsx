import { BarChart3, TrendingUp, Users, CheckSquare, DollarSign, Target } from 'lucide-react'

const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun']
const receitaMensal = [38400, 40200, 42100, 44800, 46300, 48200]
const maxReceita = Math.max(...receitaMensal)

const indicadores = [
  { label: 'NPS dos Clientes',  value: '72',  meta: '80',    pct: 90, bar: 'bg-brand-green' },
  { label: 'SLA Cumprido',      value: '94%', meta: '95%',   pct: 99, bar: 'bg-brand-teal' },
  { label: 'Tarefas no Prazo',  value: '87%', meta: '90%',   pct: 97, bar: 'bg-brand-blue' },
  { label: 'Churn Rate',        value: '1,4%',meta: '< 2%',  pct: 70, bar: 'bg-brand-teal-dark' },
]

function fmt(v: number) {
  return `R$ ${(v / 1000).toFixed(1)}k`
}

export function Gestao() {
  return (
    <div className="p-6 space-y-6 max-w-screen-xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Gestão</h1>
        <p className="text-sm text-slate-500 mt-0.5">Indicadores estratégicos do escritório</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Clientes Ativos', value: '138', change: '+8',    icon: Users,       bg: 'bg-brand-mint',   ic: 'text-brand-teal-dark' },
          { label: 'Receita MRR',     value: 'R$ 48,2k', change: '+5,3%', icon: DollarSign,  bg: 'bg-[#f0fdf6]',   ic: 'text-brand-green-dark' },
          { label: 'Ticket Médio',    value: 'R$ 349',   change: '+2,1%', icon: TrendingUp,  bg: 'bg-brand-mint',   ic: 'text-brand-teal' },
          { label: 'Tarefas/Dia',     value: '23',       change: '-2',    icon: CheckSquare, bg: 'bg-amber-50',     ic: 'text-amber-600' },
        ].map(({ label, value, change, icon: Icon, bg, ic }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${bg}`}>
                <Icon className={`w-4 h-4 ${ic}`} />
              </div>
              <span className="text-xs text-brand-green-dark font-medium">{change}</span>
            </div>
            <p className="text-xl font-bold text-slate-900">{value}</p>
            <p className="text-xs text-slate-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico receita */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-brand-teal-dark" />
              Receita Mensal 2026
            </h2>
          </div>
          <div className="flex items-end gap-2 h-40">
            {receitaMensal.map((v, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs text-slate-400">{fmt(v)}</span>
                <div
                  className={`w-full rounded-t-lg transition-all ${i === receitaMensal.length - 1 ? 'bg-brand-green' : 'bg-brand-mint'}`}
                  style={{ height: `${(v / maxReceita) * 100}%` }}
                />
                <span className="text-xs text-slate-500">{meses[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Indicadores */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <h2 className="font-semibold text-slate-900 flex items-center gap-2 mb-4">
            <Target className="w-4 h-4 text-brand-teal" />
            Metas e Indicadores
          </h2>
          <div className="space-y-4">
            {indicadores.map(({ label, value, meta, pct, bar }) => (
              <div key={label}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="font-medium text-slate-700">{label}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{value}</span>
                    <span className="text-xs text-slate-400">meta: {meta}</span>
                  </div>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${bar}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Distribuição de serviços */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <h2 className="font-semibold text-slate-900 mb-4">Distribuição de Serviços</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { servico: 'Contabilidade', clientes: 98, pct: 69, bg: 'bg-brand-teal-dark' },
            { servico: 'Fiscal',        clientes: 85, pct: 60, bg: 'bg-brand-teal' },
            { servico: 'DP/Folha',      clientes: 62, pct: 44, bg: 'bg-brand-green' },
            { servico: 'Societário',    clientes: 34, pct: 24, bg: 'bg-brand-blue' },
            { servico: 'Legalização',   clientes: 28, pct: 20, bg: 'bg-brand-green-dark' },
          ].map(({ servico, clientes, pct, bg }) => (
            <div key={servico} className="text-center p-3 bg-brand-mint/30 rounded-xl">
              <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center text-white font-bold text-sm mb-2 ${bg}`}>
                {pct}%
              </div>
              <p className="text-sm font-semibold text-slate-800">{servico}</p>
              <p className="text-xs text-slate-500">{clientes} clientes</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
