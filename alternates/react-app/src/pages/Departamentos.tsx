import { Building2, Users, CheckSquare, AlertTriangle, Plus, MoreVertical } from 'lucide-react'

const departamentos = [
  {
    id: 1, nome: 'Fiscal', cor: 'teal-dark',
    responsavel: 'Ana Costa', funcionarios: 4, tarefasAbertas: 32, tarefasAtrasadas: 3,
    obrigacoesMes: ['DCTF', 'SPED Fiscal', 'EFD-ICMS', 'GIA-ST'],
  },
  {
    id: 2, nome: 'Contábil', cor: 'green',
    responsavel: 'Bruno Lima', funcionarios: 3, tarefasAbertas: 24, tarefasAtrasadas: 0,
    obrigacoesMes: ['Balancete', 'DRE', 'Conciliação Bancária'],
  },
  {
    id: 3, nome: 'Pessoal / DP', cor: 'blue',
    responsavel: 'Carla Souza', funcionarios: 2, tarefasAbertas: 19, tarefasAtrasadas: 1,
    obrigacoesMes: ['Folha de Pagamento', 'FGTS', 'eSocial', 'CAGED'],
  },
  {
    id: 4, nome: 'Societário', cor: 'teal',
    responsavel: 'Daniel Rocha', funcionarios: 2, tarefasAbertas: 14, tarefasAtrasadas: 0,
    obrigacoesMes: ['Alterações Contratuais', 'JUCEMG', 'Certidões'],
  },
  {
    id: 5, nome: 'Legalização', cor: 'green-dark',
    responsavel: 'Elisa Martins', funcionarios: 2, tarefasAbertas: 8, tarefasAtrasadas: 2,
    obrigacoesMes: ['Abertura Empresas', 'Alvarás', 'Licenças'],
  },
]

const corMap: Record<string, { bg: string; border: string; text: string; badge: string; badgeBg: string }> = {
  'teal-dark': { bg: 'bg-brand-mint', border: 'border-brand-teal/30', text: 'text-brand-teal-dark', badge: 'bg-brand-teal-dark', badgeBg: 'bg-brand-mint text-brand-teal-dark' },
  green:       { bg: 'bg-[#f0fdf6]', border: 'border-brand-green/30', text: 'text-brand-green-dark', badge: 'bg-brand-green', badgeBg: 'bg-[#f0fdf6] text-brand-green-dark' },
  blue:        { bg: 'bg-[#EEF3FF]', border: 'border-brand-blue/30', text: 'text-brand-blue', badge: 'bg-brand-blue', badgeBg: 'bg-[#EEF3FF] text-brand-blue' },
  teal:        { bg: 'bg-brand-mint', border: 'border-brand-teal/30', text: 'text-brand-teal-dark', badge: 'bg-brand-teal', badgeBg: 'bg-brand-mint text-brand-teal-dark' },
  'green-dark':{ bg: 'bg-[#f0fdf6]', border: 'border-brand-green-dark/30', text: 'text-brand-green-dark', badge: 'bg-brand-green-dark', badgeBg: 'bg-[#f0fdf6] text-brand-green-dark' },
}

export function Departamentos() {
  return (
    <div className="p-6 space-y-5 max-w-screen-xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Departamentos</h1>
          <p className="text-sm text-slate-500 mt-0.5">Visão geral dos setores do escritório</p>
        </div>
        <button className="flex items-center gap-2 bg-brand-green text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-green-dark transition-colors shadow-sm">
          <Plus className="w-4 h-4" />
          Novo Departamento
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {departamentos.map(dept => {
          const c = corMap[dept.cor]
          return (
            <div key={dept.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <div className={`${c.bg} border-b ${c.border} px-5 py-4`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 ${c.badge} rounded-xl flex items-center justify-center`}>
                      <Building2 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className={`font-bold text-base ${c.text}`}>{dept.nome}</h3>
                      <p className="text-xs text-slate-500">Resp: {dept.responsavel}</p>
                    </div>
                  </div>
                  <button className="p-1.5 hover:bg-white/60 rounded-lg transition-colors">
                    <MoreVertical className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Users className="w-4 h-4 text-slate-400" />
                    <span><strong>{dept.funcionarios}</strong> funcionários</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <CheckSquare className="w-4 h-4 text-slate-400" />
                    <span><strong>{dept.tarefasAbertas}</strong> tarefas</span>
                  </div>
                  {dept.tarefasAtrasadas > 0 && (
                    <div className="flex items-center gap-1 text-sm text-red-600 font-medium">
                      <AlertTriangle className="w-4 h-4" />
                      <span>{dept.tarefasAtrasadas} atrasada{dept.tarefasAtrasadas > 1 ? 's' : ''}</span>
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-xs text-slate-400 font-medium mb-1.5 uppercase tracking-wide">Obrigações do mês</p>
                  <div className="flex flex-wrap gap-1.5">
                    {dept.obrigacoesMes.map(ob => (
                      <span key={ob} className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.badgeBg}`}>
                        {ob}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
