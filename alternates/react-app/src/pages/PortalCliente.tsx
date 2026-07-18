import { Globe, FileText, MessageSquare, Upload, Bell, CheckCircle, Clock, AlertCircle, Eye } from 'lucide-react'

const solicitacoes = [
  { id: 1, cliente: 'Empresa ABC Ltda', tipo: 'Certidão Negativa PGFN', status: 'em_andamento', data: '30/05' },
  { id: 2, cliente: 'Comércio XYZ', tipo: 'Declaração de IR', status: 'pendente', data: '29/05' },
  { id: 3, cliente: 'José da Silva', tipo: 'Recibo de Pagamento', status: 'concluida', data: '28/05' },
  { id: 4, cliente: 'MEI João Pereira', tipo: 'Comprovante MEI', status: 'concluida', data: '27/05' },
  { id: 5, cliente: 'Serviços Tech Ltda', tipo: 'Relatório Financeiro', status: 'parada', data: '25/05' },
]

const docs = [
  { nome: 'Balanço Patrimonial 2025', cliente: 'Empresa ABC Ltda', data: '15/05', tamanho: '2.4 MB' },
  { nome: 'DRE Abril 2026', cliente: 'Comércio XYZ', data: '12/05', tamanho: '1.1 MB' },
  { nome: 'Guia FGTS Maio', cliente: 'Serviços Tech Ltda', data: '08/05', tamanho: '0.3 MB' },
]

const statusConfig: Record<string, { label: string; color: string; icon: typeof CheckCircle }> = {
  em_andamento: { label: 'Em andamento', color: 'bg-brand-mint text-brand-teal-dark', icon: Clock },
  pendente:     { label: 'Pendente',     color: 'bg-amber-100 text-amber-700',        icon: Clock },
  concluida:    { label: 'Concluída',    color: 'bg-[#f0fdf6] text-brand-green-dark', icon: CheckCircle },
  parada:       { label: 'Parada',       color: 'bg-red-100 text-red-700',            icon: AlertCircle },
}

export function PortalCliente() {
  return (
    <div className="p-6 space-y-6 max-w-screen-xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Portal do Cliente</h1>
          <p className="text-sm text-slate-500 mt-0.5">Gestão de solicitações e documentos</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-mint transition-colors">
            <Eye className="w-4 h-4" />
            Preview do portal
          </button>
          <button className="flex items-center gap-2 bg-brand-green text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-green-dark transition-colors shadow-sm">
            <Bell className="w-4 h-4" />
            Enviar notificação
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Solicitações abertas', value: '12', icon: MessageSquare, bg: 'bg-brand-mint', text: 'text-brand-teal-dark' },
          { label: 'Docs aguardando',      value: '7',  icon: Upload,        bg: 'bg-amber-50',   text: 'text-amber-600' },
          { label: 'Clientes com acesso',  value: '98', icon: Globe,         bg: 'bg-[#f0fdf6]',  text: 'text-brand-green-dark' },
          { label: 'Resolvidas hoje',      value: '5',  icon: CheckCircle,   bg: 'bg-brand-mint', text: 'text-brand-teal' },
        ].map(({ label, value, icon: Icon, bg, text }) => (
          <div key={label} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-slate-500">{label}</span>
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${bg}`}>
                <Icon className={`w-4 h-4 ${text}`} />
              </div>
            </div>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Solicitações */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-brand-teal-dark" />
              Solicitações Recentes
            </h2>
            <button className="text-xs text-brand-teal-dark hover:underline">Ver todas</button>
          </div>
          <div className="space-y-2">
            {solicitacoes.map(s => {
              const { label, color, icon: StatusIcon } = statusConfig[s.status]
              return (
                <div key={s.id} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-brand-mint/20 transition-colors cursor-pointer">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-slate-900 truncate">{s.tipo}</p>
                    <p className="text-xs text-slate-500">{s.cliente} · {s.data}</p>
                  </div>
                  <span className={`ml-3 text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1 ${color}`}>
                    <StatusIcon className="w-3 h-3" />
                    {label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Documentos */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-brand-green-dark" />
              Documentos Recentes
            </h2>
            <button className="text-xs text-brand-teal-dark hover:underline">Ver todos</button>
          </div>
          <div className="space-y-2">
            {docs.map((d, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:bg-brand-mint/20 transition-colors cursor-pointer">
                <div className="w-9 h-9 bg-brand-mint rounded-xl flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 text-brand-teal-dark" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-slate-900 truncate">{d.nome}</p>
                  <p className="text-xs text-slate-500">{d.cliente} · {d.data} · {d.tamanho}</p>
                </div>
                <button className="text-xs text-brand-teal-dark hover:underline flex-shrink-0">Baixar</button>
              </div>
            ))}
          </div>

          <div className="mt-4 p-4 border-2 border-dashed border-brand-teal/30 rounded-xl text-center hover:border-brand-teal hover:bg-brand-mint/30 transition-colors cursor-pointer">
            <Upload className="w-5 h-5 text-brand-teal mx-auto mb-1" />
            <p className="text-sm text-slate-500">Arraste documentos ou <span className="text-brand-teal-dark font-medium">clique para enviar</span></p>
          </div>
        </div>
      </div>
    </div>
  )
}
