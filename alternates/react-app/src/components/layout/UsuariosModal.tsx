import { useState } from 'react'
import {
  X, Users, Plus, Search, MoreVertical, Mail,
  ShieldCheck, Building2, Briefcase, CheckCircle2, XCircle,
  Edit2, Trash2, KeyRound, UserCog, ChevronDown, Filter,
} from 'lucide-react'
import { cn } from '../../lib/utils'

interface UsuariosModalProps {
  onClose: () => void
}

type Status = 'ativo' | 'inativo' | 'pendente'
type NivelAcesso = 'administrador' | 'gestor' | 'colaborador' | 'visualizador'

interface Usuario {
  id: number
  nome: string
  email: string
  telefone: string
  cargo: string
  departamento: string
  nivelAcesso: NivelAcesso
  status: Status
  iniciais: string
  cor: string
  dataEntrada: string
}

const usuarios: Usuario[] = [
  {
    id: 1, nome: 'Vanessa Alves', email: 'vanessa@escritorio.com.br', telefone: '(11) 99999-0001',
    cargo: 'Sócia Administradora', departamento: 'Gestão', nivelAcesso: 'administrador',
    status: 'ativo', iniciais: 'VA', cor: 'bg-brand-teal-dark', dataEntrada: '01/01/2020',
  },
  {
    id: 2, nome: 'Ana Costa', email: 'ana@escritorio.com.br', telefone: '(11) 99999-0002',
    cargo: 'Analista Fiscal', departamento: 'Fiscal', nivelAcesso: 'colaborador',
    status: 'ativo', iniciais: 'AC', cor: 'bg-brand-green', dataEntrada: '05/03/2021',
  },
  {
    id: 3, nome: 'Bruno Lima', email: 'bruno@escritorio.com.br', telefone: '(11) 99999-0003',
    cargo: 'Analista Contábil', departamento: 'Contábil', nivelAcesso: 'colaborador',
    status: 'ativo', iniciais: 'BL', cor: 'bg-brand-blue', dataEntrada: '10/06/2021',
  },
  {
    id: 4, nome: 'Carla Souza', email: 'carla@escritorio.com.br', telefone: '(11) 99999-0004',
    cargo: 'Analista Pessoal', departamento: 'Pessoal', nivelAcesso: 'colaborador',
    status: 'ativo', iniciais: 'CS', cor: 'bg-purple-500', dataEntrada: '15/08/2021',
  },
  {
    id: 5, nome: 'Daniel Rocha', email: 'daniel@escritorio.com.br', telefone: '(11) 99999-0005',
    cargo: 'Analista Societário', departamento: 'Societário', nivelAcesso: 'gestor',
    status: 'ativo', iniciais: 'DR', cor: 'bg-orange-500', dataEntrada: '20/02/2022',
  },
  {
    id: 6, nome: 'Elisa Martins', email: 'elisa@escritorio.com.br', telefone: '(11) 99999-0006',
    cargo: 'Assistente Legalização', departamento: 'Legalização', nivelAcesso: 'colaborador',
    status: 'ativo', iniciais: 'EM', cor: 'bg-pink-500', dataEntrada: '01/09/2022',
  },
  {
    id: 7, nome: 'Felipe Torres', email: 'felipe@escritorio.com.br', telefone: '(11) 99999-0007',
    cargo: 'Assistente Fiscal', departamento: 'Fiscal', nivelAcesso: 'visualizador',
    status: 'pendente', iniciais: 'FT', cor: 'bg-slate-400', dataEntrada: '10/05/2026',
  },
]

const nivelConfig: Record<NivelAcesso, { label: string; color: string }> = {
  administrador: { label: 'Administrador', color: 'bg-brand-green/20 text-brand-green-dark' },
  gestor:        { label: 'Gestor',        color: 'bg-brand-blue/20 text-brand-blue' },
  colaborador:   { label: 'Colaborador',   color: 'bg-slate-100 text-slate-600' },
  visualizador:  { label: 'Visualizador',  color: 'bg-amber-100 text-amber-700' },
}

const statusConfig: Record<Status, { label: string; color: string; dot: string }> = {
  ativo:    { label: 'Ativo',    color: 'text-green-600',  dot: 'bg-green-500' },
  inativo:  { label: 'Inativo',  color: 'text-slate-400',  dot: 'bg-slate-300' },
  pendente: { label: 'Pendente', color: 'text-amber-600',  dot: 'bg-amber-400' },
}

type FormData = {
  nome: string; email: string; telefone: string
  cargo: string; departamento: string; nivelAcesso: NivelAcesso
}

const formVazio: FormData = {
  nome: '', email: '', telefone: '', cargo: '', departamento: '', nivelAcesso: 'colaborador',
}

export function UsuariosModal({ onClose }: UsuariosModalProps) {
  const [busca, setBusca] = useState('')
  const [filtroStatus, setFiltroStatus] = useState<'todos' | Status>('todos')
  const [filtroNivel, setFiltroNivel] = useState<'todos' | NivelAcesso>('todos')
  const [menuAberto, setMenuAberto] = useState<number | null>(null)
  const [modalForm, setModalForm] = useState(false)
  const [editando, setEditando] = useState<Usuario | null>(null)
  const [form, setForm] = useState<FormData>(formVazio)
  const [lista, setLista] = useState<Usuario[]>(usuarios)
  const [confirmDelete, setConfirmDelete] = useState<Usuario | null>(null)
  const [saved, setSaved] = useState(false)

  const filtrados = lista.filter(u => {
    const buscaOk = u.nome.toLowerCase().includes(busca.toLowerCase()) ||
                    u.email.toLowerCase().includes(busca.toLowerCase()) ||
                    u.departamento.toLowerCase().includes(busca.toLowerCase())
    const statusOk = filtroStatus === 'todos' || u.status === filtroStatus
    const nivelOk  = filtroNivel  === 'todos' || u.nivelAcesso === filtroNivel
    return buscaOk && statusOk && nivelOk
  })

  function abrirNovoUsuario() {
    setEditando(null)
    setForm(formVazio)
    setModalForm(true)
  }

  function abrirEditar(u: Usuario) {
    setEditando(u)
    setForm({ nome: u.nome, email: u.email, telefone: u.telefone, cargo: u.cargo, departamento: u.departamento, nivelAcesso: u.nivelAcesso })
    setModalForm(true)
    setMenuAberto(null)
  }

  function salvar() {
    if (!form.nome || !form.email) return
    if (editando) {
      setLista(l => l.map(u => u.id === editando.id ? { ...u, ...form } : u))
    } else {
      const novo: Usuario = {
        id: Date.now(), ...form, status: 'pendente',
        iniciais: form.nome.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase(),
        cor: 'bg-brand-teal', dataEntrada: new Date().toLocaleDateString('pt-BR'),
      }
      setLista(l => [...l, novo])
    }
    setSaved(true)
    setTimeout(() => { setSaved(false); setModalForm(false) }, 1200)
  }

  function excluir(u: Usuario) {
    setLista(l => l.filter(x => x.id !== u.id))
    setConfirmDelete(null)
    setMenuAberto(null)
  }

  function alternarStatus(u: Usuario) {
    setLista(l => l.map(x => x.id === u.id
      ? { ...x, status: x.status === 'ativo' ? 'inativo' : 'ativo' }
      : x))
    setMenuAberto(null)
  }

  const set = (k: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  return (
    <>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" onClick={onClose} />

      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="pointer-events-auto bg-white rounded-2xl shadow-2xl w-full max-w-4xl flex flex-col overflow-hidden"
          style={{ maxHeight: '90vh' }}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #C8EEE9 0%, #f0fdf8 100%)' }}>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-brand-teal-dark rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">Usuários</h2>
                <p className="text-xs text-slate-500">{lista.filter(u => u.status === 'ativo').length} ativos · {lista.length} no total</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={abrirNovoUsuario}
                className="flex items-center gap-1.5 px-4 py-2 bg-brand-green hover:bg-brand-green-dark text-white text-sm font-medium rounded-xl transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
                Novo usuário
              </button>
              <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-white/60 rounded-xl transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Filtros */}
          <div className="flex items-center gap-3 px-6 py-3 border-b border-slate-100 bg-slate-50/60 flex-shrink-0 flex-wrap">
            <div className="relative flex-1 min-w-48">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Buscar por nome, e-mail ou departamento..."
                value={busca}
                onChange={e => setBusca(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green bg-white"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={filtroStatus}
                onChange={e => setFiltroStatus(e.target.value as 'todos' | Status)}
                className="text-sm border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-green bg-white"
              >
                <option value="todos">Todos os status</option>
                <option value="ativo">Ativo</option>
                <option value="pendente">Pendente</option>
                <option value="inativo">Inativo</option>
              </select>
              <select
                value={filtroNivel}
                onChange={e => setFiltroNivel(e.target.value as 'todos' | NivelAcesso)}
                className="text-sm border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-green bg-white"
              >
                <option value="todos">Todos os níveis</option>
                <option value="administrador">Administrador</option>
                <option value="gestor">Gestor</option>
                <option value="colaborador">Colaborador</option>
                <option value="visualizador">Visualizador</option>
              </select>
            </div>
          </div>

          {/* Lista */}
          <div className="flex-1 overflow-y-auto">
            {filtrados.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-slate-400">
                <Users className="w-10 h-10 mb-2 opacity-30" />
                <p className="text-sm">Nenhum usuário encontrado</p>
              </div>
            ) : (
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-100 bg-slate-50/40">
                    <th className="text-left text-xs font-semibold text-slate-500 px-6 py-3">Usuário</th>
                    <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3 hidden md:table-cell">Departamento</th>
                    <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3 hidden lg:table-cell">Nível de acesso</th>
                    <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3">Status</th>
                    <th className="text-left text-xs font-semibold text-slate-500 px-4 py-3 hidden lg:table-cell">Desde</th>
                    <th className="px-4 py-3 w-10" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filtrados.map(u => (
                    <tr key={u.id} className="hover:bg-slate-50/60 transition-colors group">
                      {/* Usuário */}
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className={cn('w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0', u.cor)}>
                            {u.iniciais}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-900 leading-tight">{u.nome}</p>
                            <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                              <Mail className="w-3 h-3" />{u.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      {/* Departamento */}
                      <td className="px-4 py-3.5 hidden md:table-cell">
                        <div className="flex items-center gap-1.5 text-sm text-slate-600">
                          <Building2 className="w-3.5 h-3.5 text-slate-400" />
                          <span>{u.departamento}</span>
                        </div>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                          <Briefcase className="w-3 h-3" />{u.cargo}
                        </p>
                      </td>
                      {/* Nível */}
                      <td className="px-4 py-3.5 hidden lg:table-cell">
                        <span className={cn('inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full', nivelConfig[u.nivelAcesso].color)}>
                          <ShieldCheck className="w-3 h-3" />
                          {nivelConfig[u.nivelAcesso].label}
                        </span>
                      </td>
                      {/* Status */}
                      <td className="px-4 py-3.5">
                        <span className={cn('inline-flex items-center gap-1.5 text-xs font-medium', statusConfig[u.status].color)}>
                          <span className={cn('w-1.5 h-1.5 rounded-full', statusConfig[u.status].dot)} />
                          {statusConfig[u.status].label}
                        </span>
                      </td>
                      {/* Data */}
                      <td className="px-4 py-3.5 text-xs text-slate-400 hidden lg:table-cell">{u.dataEntrada}</td>
                      {/* Ações */}
                      <td className="px-4 py-3.5 relative">
                        <button
                          onClick={() => setMenuAberto(menuAberto === u.id ? null : u.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                        {menuAberto === u.id && (
                          <div className="absolute right-4 top-10 z-10 bg-white border border-slate-200 rounded-xl shadow-lg py-1 w-44">
                            <button onClick={() => abrirEditar(u)}
                              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                              <Edit2 className="w-3.5 h-3.5 text-slate-400" /> Editar dados
                            </button>
                            <button onClick={() => { setMenuAberto(null) }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                              <KeyRound className="w-3.5 h-3.5 text-slate-400" /> Redefinir senha
                            </button>
                            <button onClick={() => { setMenuAberto(null) }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                              <UserCog className="w-3.5 h-3.5 text-slate-400" /> Permissões
                            </button>
                            <button onClick={() => alternarStatus(u)}
                              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 transition-colors">
                              {u.status === 'ativo'
                                ? <><XCircle className="w-3.5 h-3.5 text-amber-500" /> Desativar</>
                                : <><CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> Ativar</>
                              }
                            </button>
                            <div className="my-1 border-t border-slate-100" />
                            <button onClick={() => { setConfirmDelete(u); setMenuAberto(null) }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                              <Trash2 className="w-3.5 h-3.5" /> Excluir usuário
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-3 border-t border-slate-100 bg-slate-50/60 flex-shrink-0 flex items-center justify-between">
            <p className="text-xs text-slate-400">{filtrados.length} usuário{filtrados.length !== 1 ? 's' : ''} exibido{filtrados.length !== 1 ? 's' : ''}</p>
            <button onClick={onClose} className="px-4 py-2 text-sm text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors">
              Fechar
            </button>
          </div>
        </div>
      </div>

      {/* Modal novo/editar usuário */}
      {modalForm && (
        <>
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]" onClick={() => setModalForm(false)} />
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none">
            <div
              className="pointer-events-auto bg-white rounded-2xl shadow-2xl w-full max-w-md"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <h3 className="font-bold text-slate-900">{editando ? 'Editar usuário' : 'Novo usuário'}</h3>
                <button onClick={() => setModalForm(false)} className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="px-6 py-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Nome completo *</label>
                  <input value={form.nome} onChange={set('nome')} placeholder="Ex: João Silva"
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">E-mail *</label>
                  <input value={form.email} onChange={set('email')} type="email" placeholder="joao@escritorio.com.br"
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Telefone</label>
                    <input value={form.telefone} onChange={set('telefone')} placeholder="(11) 99999-0000"
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Cargo</label>
                    <input value={form.cargo} onChange={set('cargo')} placeholder="Ex: Analista Fiscal"
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Departamento</label>
                    <input value={form.departamento} onChange={set('departamento')} placeholder="Ex: Fiscal"
                      className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1.5">Nível de acesso</label>
                    <div className="relative">
                      <select value={form.nivelAcesso} onChange={set('nivelAcesso')}
                        className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green appearance-none bg-white">
                        <option value="administrador">Administrador</option>
                        <option value="gestor">Gestor</option>
                        <option value="colaborador">Colaborador</option>
                        <option value="visualizador">Visualizador</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                  </div>
                </div>
                {!editando && (
                  <div className="p-3 bg-brand-mint rounded-xl text-xs text-brand-teal-dark">
                    Um convite será enviado para o e-mail cadastrado com as instruções de acesso.
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50/60">
                <button onClick={() => setModalForm(false)}
                  className="px-4 py-2 text-sm text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors">
                  Cancelar
                </button>
                <button
                  onClick={salvar}
                  disabled={!form.nome || !form.email}
                  className={cn(
                    'px-5 py-2 rounded-xl text-sm font-medium transition-all shadow-sm',
                    saved
                      ? 'bg-brand-green-dark text-white'
                      : (!form.nome || !form.email)
                        ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        : 'bg-brand-green hover:bg-brand-green-dark text-white'
                  )}
                >
                  {saved ? 'Salvo!' : editando ? 'Salvar alterações' : 'Convidar usuário'}
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Confirmar exclusão */}
      {confirmDelete && (
        <>
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60]" onClick={() => setConfirmDelete(null)} />
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none">
            <div className="pointer-events-auto bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6" onClick={e => e.stopPropagation()}>
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="font-bold text-slate-900 text-center mb-1">Excluir usuário</h3>
              <p className="text-sm text-slate-500 text-center mb-6">
                Tem certeza que deseja excluir <strong>{confirmDelete.nome}</strong>? Esta ação não pode ser desfeita.
              </p>
              <div className="flex gap-3">
                <button onClick={() => setConfirmDelete(null)}
                  className="flex-1 px-4 py-2.5 text-sm border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
                  Cancelar
                </button>
                <button onClick={() => excluir(confirmDelete)}
                  className="flex-1 px-4 py-2.5 text-sm bg-red-600 hover:bg-red-700 text-white rounded-xl transition-colors font-medium">
                  Sim, excluir
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}
