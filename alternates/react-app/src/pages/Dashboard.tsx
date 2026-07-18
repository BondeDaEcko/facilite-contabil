import {
  Users, CheckSquare, DollarSign, TrendingUp, AlertTriangle,
  Clock, ArrowUpRight, ArrowDownRight, BarChart3, Calendar,
  FileText, Zap,
} from 'lucide-react'

const kpis = [
  { label: 'Total de Clientes', value: '142', change: '+8', up: true, icon: Users, bg: 'bg-brand-mint', text: 'text-brand-teal-dark' },
  { label: 'Tarefas Abertas', value: '89', change: '+12', up: false, icon: CheckSquare, bg: 'bg-amber-50', text: 'text-amber-600' },
  { label: 'Receita do Mês', value: 'R$ 48.200', change: '+5,3%', up: true, icon: DollarSign, bg: 'bg-brand-mint', text: 'text-brand-green-dark' },
  { label: 'Novos Negócios', value: '7', change: '+3', up: true, icon: TrendingUp, bg: 'bg-[#EEF3FF]', text: 'text-brand-blue' },
]

const urgentes = [
  { tipo: 'DCTF', cliente: 'Empresa ABC Ltda', vence: 'Hoje', cor: 'bg-red-50 border-red-200 text-red-700' },
  { tipo: 'SPED Fiscal', cliente: 'Comércio XYZ', vence: 'Amanhã', cor: 'bg-orange-50 border-orange-200 text-orange-700' },
  { tipo: 'REINF', cliente: 'Serviços 123', vence: '3 dias', cor: 'bg-amber-50 border-amber-200 text-amber-700' },
  { tipo: 'PGDAS-D', cliente: 'MEI Silva', vence: '5 dias', cor: 'bg-brand-mint border-brand-teal/40 text-brand-teal-dark' },
]

const atividades = [
  { acao: 'Tarefa concluída', detalhe: 'IRPJ enviado — Empresa ABC', tempo: '10 min', cor: 'bg-brand-green' },
  { acao: 'Novo cliente', detalhe: 'Padaria Dona Maria foi cadastrada', tempo: '1h', cor: 'bg-brand-blue' },
  { acao: 'Alerta de prazo', detalhe: 'DCTF vence hoje às 23:59', tempo: '2h', cor: 'bg-red-500' },
  { acao: 'Solicitação recebida', detalhe: 'Comércio XYZ — certidão PGFN', tempo: '3h', cor: 'bg-brand-teal' },
  { acao: 'Certificado digital', detalhe: 'ME Souza — vence em 7 dias', tempo: '5h', cor: 'bg-amber-500' },
]

const departamentos = [
  { nome: 'Fiscal', tarefas: 32, concluidas: 18, bar: 'bg-brand-teal-dark' },
  { nome: 'Contábil', tarefas: 24, concluidas: 20, bar: 'bg-brand-green' },
  { nome: 'Pessoal/DP', tarefas: 19, concluidas: 10, bar: 'bg-brand-teal' },
  { nome: 'Societário', tarefas: 14, concluidas: 12, bar: 'bg-brand-blue' },
]

export function Dashboard() {
  return (
    <div className="p-6 space-y-6 max-w-screen-xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Bom dia, Vanessa!</h1>
          <p className="text-slate-500 text-sm mt-0.5">Domingo, 1 de junho de 2026</p>
        </div>
        <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-700 px-4 py-2 rounded-xl text-sm font-medium">
          <AlertTriangle className="w-4 h-4" />
          3 obrigações vencem hoje
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map(({ label, value, change, up, icon: Icon, bg, text }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-slate-500 font-medium">{label}</span>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${bg}`}>
                <Icon className={`w-5 h-5 ${text}`} />
              </div>
            </div>
            <p className="text-3xl font-bold text-slate-900">{value}</p>
            <div className="flex items-center gap-1 mt-1.5">
              {up
                ? <ArrowUpRight className="w-4 h-4 text-brand-green" />
                : <ArrowDownRight className="w-4 h-4 text-red-500" />}
              <span className={`text-xs font-semibold ${up ? 'text-brand-green-dark' : 'text-red-600'}`}>{change}</span>
              <span className="text-xs text-slate-400">vs. mês anterior</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Obrigações urgentes */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-red-500" />
              <h2 className="font-semibold text-slate-900">Obrigações Urgentes</h2>
            </div>
            <button className="text-xs text-brand-teal-dark hover:underline">Ver todas</button>
          </div>
          <div className="space-y-2">
            {urgentes.map((u, i) => (
              <div key={i} className={`flex items-center justify-between p-3 rounded-xl border ${u.cor}`}>
                <div>
                  <p className="font-semibold text-sm">{u.tipo}</p>
                  <p className="text-xs opacity-80">{u.cliente}</p>
                </div>
                <span className="text-xs font-bold">{u.vence}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Departamentos */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-5 h-5 text-brand-teal-dark" />
            <h2 className="font-semibold text-slate-900">Produtividade por Depto</h2>
          </div>
          <div className="space-y-4">
            {departamentos.map(({ nome, tarefas, concluidas, bar }) => {
              const pct = Math.round((concluidas / tarefas) * 100)
              return (
                <div key={nome}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="font-medium text-slate-700">{nome}</span>
                    <span className="text-slate-500">{concluidas}/{tarefas}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${bar}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Atividades */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-brand-teal" />
            <h2 className="font-semibold text-slate-900">Atividade Recente</h2>
          </div>
          <div className="space-y-3">
            {atividades.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${a.cor}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800">{a.acao}</p>
                  <p className="text-xs text-slate-500 truncate">{a.detalhe}</p>
                </div>
                <span className="text-xs text-slate-400 flex-shrink-0">{a.tempo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Próximas obrigações */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-brand-teal-dark" />
            <h2 className="font-semibold text-slate-900">Próximas Obrigações — Junho 2026</h2>
          </div>
          <button className="flex items-center gap-1 text-sm text-brand-teal-dark hover:underline">
            <FileText className="w-4 h-4" />
            Calendário completo
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { data: '07/06', obrigacao: 'SIMPLES Nacional', qtd: 12, cor: 'border-brand-teal/40 bg-brand-mint' },
            { data: '15/06', obrigacao: 'DCTF Mensal', qtd: 8, cor: 'border-brand-teal/40 bg-brand-mint' },
            { data: '20/06', obrigacao: 'SPED Fiscal', qtd: 5, cor: 'border-brand-teal/40 bg-brand-mint' },
            { data: '30/06', obrigacao: 'REINF', qtd: 14, cor: 'border-brand-teal/40 bg-brand-mint' },
          ].map(({ data, obrigacao, qtd, cor }) => (
            <div key={data} className={`rounded-xl p-3 border ${cor}`}>
              <p className="text-lg font-bold text-brand-teal-dark">{data}</p>
              <p className="text-sm text-slate-700 font-medium">{obrigacao}</p>
              <p className="text-xs text-slate-500 mt-1">{qtd} clientes</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
