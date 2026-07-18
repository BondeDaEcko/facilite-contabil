import { useState } from 'react'
import { useEquipeStore } from '../store/equipeStore'
import { Avatar } from '../components/shared/Avatar'
import { Save, Building2, Users, Globe, Bell } from 'lucide-react'
import { cn } from '../lib/utils'

type Tab = 'escritorio' | 'usuarios' | 'tribunais' | 'notificacoes'

const tribunalStatuses = [
  { name: 'TJSP', url: 'https://esaj.tjsp.jus.br', active: true },
  { name: 'TRT-2', url: 'https://pje.trt2.jus.br', active: true },
  { name: 'TRF-3', url: 'https://pje1g.trf3.jus.br', active: true },
  { name: 'STJ', url: 'https://processo.stj.jus.br', active: true },
  { name: 'STF', url: 'https://portal.stf.jus.br', active: true },
  { name: 'TRF-4', url: 'https://eproc.trf4.jus.br', active: false },
]

export function Configuracoes() {
  const { funcionarios } = useEquipeStore()
  const [tab, setTab] = useState<Tab>('escritorio')
  const [saved, setSaved] = useState(false)
  const [escritorio, setEscritorio] = useState({
    nome: 'LealCastro Advocacia',
    cnpj: '12.345.678/0001-90',
    oab: 'OAB/SP 45.231',
    endereco: 'Av. Paulista, 1.000 - Bela Vista, São Paulo/SP',
    telefone: '(11) 3344-5500',
    email: 'contato@lealcastrolaw.com.br',
  })

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const tabs = [
    { id: 'escritorio' as Tab, label: 'Escritório', icon: Building2 },
    { id: 'usuarios' as Tab, label: 'Usuários', icon: Users },
    { id: 'tribunais' as Tab, label: 'Tribunais', icon: Globe },
    { id: 'notificacoes' as Tab, label: 'Notificações', icon: Bell },
  ]

  return (
    <div className="p-4 md:p-6 bg-slate-50 min-h-full max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Configurações</h1>
        <p className="text-slate-500 text-sm">Gerencie as configurações do sistema</p>
      </div>

      <div className="flex gap-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-1.5 mb-6 overflow-x-auto">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              'flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap',
              tab === t.id ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
            )}
          >
            <t.icon className="w-4 h-4" />
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        {tab === 'escritorio' && (
          <div className="space-y-5">
            <h2 className="font-semibold text-slate-900 text-base">Dados do Escritório</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { key: 'nome', label: 'Nome do Escritório' },
                { key: 'cnpj', label: 'CNPJ' },
                { key: 'oab', label: 'Registro OAB' },
                { key: 'telefone', label: 'Telefone' },
                { key: 'email', label: 'E-mail' },
              ].map(field => (
                <div key={field.key} className={field.key === 'nome' || field.key === 'email' ? 'col-span-2' : ''}>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{field.label}</label>
                  <input
                    value={escritorio[field.key as keyof typeof escritorio]}
                    onChange={e => setEscritorio(s => ({ ...s, [field.key]: e.target.value }))}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              ))}
              <div className="col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Endereço</label>
                <input
                  value={escritorio.endereco}
                  onChange={e => setEscritorio(s => ({ ...s, endereco: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Logo do Escritório</label>
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:border-blue-300 cursor-pointer transition-colors">
                <p className="text-sm text-slate-400">Clique para fazer upload do logo</p>
                <p className="text-xs text-slate-300 mt-1">PNG, SVG — máx. 2MB</p>
              </div>
            </div>
          </div>
        )}

        {tab === 'usuarios' && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-semibold text-slate-900 text-base">Membros da Equipe</h2>
            </div>
            <div className="space-y-3">
              {funcionarios.map(f => (
                <div key={f.id} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <Avatar funcionario={f} size="md" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900">{f.nome}</p>
                    <p className="text-sm text-slate-500">{f.cargo}{f.oab ? ` · ${f.oab}` : ''}</p>
                    <p className="text-xs text-slate-400">{f.email}</p>
                  </div>
                  <button className="px-3 py-1.5 border border-slate-200 text-sm text-slate-600 rounded-xl hover:bg-white transition-colors">
                    Editar
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'tribunais' && (
          <div>
            <h2 className="font-semibold text-slate-900 text-base mb-2">Integração com Tribunais</h2>
            <p className="text-sm text-slate-500 mb-5">Configure as URLs e credenciais para integração futura com APIs processuais.</p>
            <div className="space-y-3">
              {tribunalStatuses.map(t => (
                <div key={t.name} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <div className={cn('w-3 h-3 rounded-full', t.active ? 'bg-green-500' : 'bg-slate-300')} />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
                    <p className="text-xs text-slate-400 truncate">{t.url}</p>
                  </div>
                  <span className={cn('text-xs px-2.5 py-1 rounded-full font-medium', t.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500')}>
                    {t.active ? 'Configurado' : 'Pendente'}
                  </span>
                  <button className="px-3 py-1.5 border border-slate-200 text-sm text-slate-600 rounded-xl hover:bg-white transition-colors">
                    Configurar
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="text-sm text-blue-700 font-medium">Integração com APIs em desenvolvimento</p>
              <p className="text-xs text-blue-600 mt-1">O sistema está preparado para receber integrações automáticas de movimentação processual via APIs dos tribunais. Por ora, use o cadastro manual de movimentações.</p>
            </div>
          </div>
        )}

        {tab === 'notificacoes' && (
          <div>
            <h2 className="font-semibold text-slate-900 text-base mb-5">Preferências de Notificação</h2>
            <div className="space-y-4">
              {[
                { label: 'Prazos com menos de 3 dias', desc: 'Alertas para prazos críticos iminentes', checked: true },
                { label: 'Audiências do dia', desc: 'Lembrete no início do dia para audiências agendadas', checked: true },
                { label: 'Tarefas atrasadas', desc: 'Notificação quando tarefas passam do prazo', checked: true },
                { label: 'Novos documentos', desc: 'Aviso quando um documento é adicionado ao processo', checked: false },
                { label: 'Honorários vencidos', desc: 'Alerta quando lançamentos financeiros vencem', checked: true },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <input type="checkbox" defaultChecked={item.checked} className="mt-0.5 w-4 h-4 rounded text-blue-600 cursor-pointer" />
                  <div>
                    <p className="font-medium text-slate-900 text-sm">{item.label}</p>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex justify-end mt-6 pt-4 border-t border-slate-100">
          <button
            onClick={handleSave}
            className={cn(
              'flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all',
              saved ? 'bg-green-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'
            )}
          >
            <Save className="w-4 h-4" />
            {saved ? 'Salvo!' : 'Salvar Configurações'}
          </button>
        </div>
      </div>
    </div>
  )
}
