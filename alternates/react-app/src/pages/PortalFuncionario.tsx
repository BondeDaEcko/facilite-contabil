import { UserCircle, CheckSquare, Clock, Star } from 'lucide-react'

const funcionarios = [
  { id: 1, nome: 'Ana Costa', cargo: 'Analista Fiscal', depto: 'Fiscal', tarefasAbertas: 14, tarefasConcluidas: 28, sobrecarga: true, nota: 4.8 },
  { id: 2, nome: 'Bruno Lima', cargo: 'Contador', depto: 'Contábil', tarefasAbertas: 9, tarefasConcluidas: 35, sobrecarga: false, nota: 4.9 },
  { id: 3, nome: 'Carla Souza', cargo: 'Analista DP', depto: 'Pessoal', tarefasAbertas: 11, tarefasConcluidas: 22, sobrecarga: false, nota: 4.7 },
  { id: 4, nome: 'Daniel Rocha', cargo: 'Assistente Societário', depto: 'Societário', tarefasAbertas: 7, tarefasConcluidas: 18, sobrecarga: false, nota: 4.5 },
  { id: 5, nome: 'Elisa Martins', cargo: 'Analista Legalização', depto: 'Legalização', tarefasAbertas: 10, tarefasConcluidas: 15, sobrecarga: true, nota: 4.6 },
]

const minhasTarefas = [
  { titulo: 'DCTF — Empresa ABC', prazo: 'Hoje', status: 'atrasada' },
  { titulo: 'SPED Fiscal — Tech Ltda', prazo: '15/06', status: 'em_andamento' },
  { titulo: 'EFD-ICMS — Comércio XYZ', prazo: '20/06', status: 'pendente' },
]

const statusColors: Record<string, string> = {
  atrasada:     'text-red-600 bg-red-50',
  em_andamento: 'text-brand-teal-dark bg-brand-mint',
  pendente:     'text-amber-600 bg-amber-50',
}

export function PortalFuncionario() {
  return (
    <div className="p-6 space-y-6 max-w-screen-xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Portal do Funcionário</h1>
        <p className="text-sm text-slate-500 mt-0.5">Visão individual e de equipe</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Minha área */}
        <div className="lg:col-span-1 space-y-4">
          <div className="rounded-2xl p-5 text-white" style={{ background: 'linear-gradient(135deg, #1B7878 0%, #2DBD82 100%)' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white font-bold text-lg">
                VA
              </div>
              <div>
                <p className="font-bold">Vanessa Alves</p>
                <p className="text-white/70 text-sm">Administradora</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white/15 rounded-xl p-3 text-center">
                <p className="text-2xl font-bold">5</p>
                <p className="text-xs text-white/70">Tarefas hoje</p>
              </div>
              <div className="bg-white/15 rounded-xl p-3 text-center">
                <p className="text-2xl font-bold">32</p>
                <p className="text-xs text-white/70">No mês</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-brand-teal-dark" />
              Minhas Tarefas
            </h3>
            <div className="space-y-2">
              {minhasTarefas.map((t, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 hover:bg-brand-mint/20">
                  <div>
                    <p className="text-sm font-medium text-slate-800">{t.titulo}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span className="text-xs text-slate-500">{t.prazo}</span>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColors[t.status]}`}>
                    {t.status === 'atrasada' ? 'Atrasada' : t.status === 'em_andamento' ? 'Em andamento' : 'Pendente'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Equipe */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900 flex items-center gap-2">
              <UserCircle className="w-4 h-4 text-brand-teal-dark" />
              Equipe — Desempenho
            </h2>
          </div>
          <div className="space-y-3">
            {funcionarios.map(f => {
              const total = f.tarefasAbertas + f.tarefasConcluidas
              const pct = Math.round((f.tarefasConcluidas / total) * 100)
              return (
                <div key={f.id} className="flex items-center gap-4 p-3 rounded-xl border border-slate-100 hover:bg-brand-mint/20 transition-colors">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #1B7878, #2DBD82)' }}>
                    {f.nome.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm text-slate-900">{f.nome}</p>
                      {f.sobrecarga && (
                        <span className="text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full font-medium">Sobrecarga</span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500">{f.cargo} · {f.depto}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-brand-teal rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs text-slate-400 flex-shrink-0">{f.tarefasConcluidas}/{total}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-sm font-semibold text-slate-700">{f.nota}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
