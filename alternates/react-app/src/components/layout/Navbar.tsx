import { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { DadosPessoaisModal } from './DadosPessoaisModal'
import { DadosLoginModal } from './DadosLoginModal'
import { PreferenciasModal } from './PreferenciasModal'
import { UsuariosModal } from './UsuariosModal'
import { DadosEmpresaModal } from './DadosEmpresaModal'
import {
  Menu, Search, Bell, ChevronRight, ChevronDown,
  UserCircle, UserCog, KeyRound, SlidersHorizontal,
  Users, ShieldCheck, Building2, Briefcase,
  Settings2, ListChecks, Tags, Receipt, ClipboardList, RotateCcw, Timer,
  Link2, PenLine, MessageCircle, HardDrive, CreditCard, FilePen,
  LifeBuoy, LogOut,
} from 'lucide-react'
import { cn } from '../../lib/utils'

const breadcrumbMap: Record<string, string> = {
  '/': 'Dashboard',
  '/clientes': 'Clientes',
  '/comercial': 'Comercial',
  '/implantacao': 'Implantação',
  '/departamentos': 'Departamentos',
  '/tarefas': 'Tarefas',
  '/portal-cliente': 'Portal do Cliente',
  '/portal-funcionario': 'Portal do Funcionário',
  '/financeiro': 'Financeiro',
  '/gestao': 'Gestão',
  '/central-inteligencia': 'Central de Inteligência',
}

interface NavbarProps {
  onMenuClick: () => void
}

// ─── Estrutura do menu ────────────────────────────────────────────────────────

type MenuItem = { icon: React.ElementType; label: string; actionId?: string }
type Section =
  | { kind: 'link';    icon: React.ElementType; label: string; actionId?: string }
  | { kind: 'group';   icon: React.ElementType; label: string; items: MenuItem[] }
  | { kind: 'divider' }

const menuStructure: Section[] = [
  {
    kind: 'group',
    icon: UserCircle,
    label: 'Minha Conta',
    items: [
      { icon: UserCog,           label: 'Dados pessoais',   actionId: 'dados-pessoais' },
      { icon: KeyRound,          label: 'Dados de login',   actionId: 'dados-login' },
      { icon: SlidersHorizontal, label: 'Preferências',     actionId: 'preferencias' },
      { icon: Building2,         label: 'Dados da empresa', actionId: 'dados-empresa' },
    ],
  },
  { kind: 'divider' },
  {
    kind: 'group',
    icon: Building2,
    label: 'Organização',
    items: [
      { icon: Users,      label: 'Usuários', actionId: 'usuarios' },
      { icon: ShieldCheck,label: 'Permissões'    },
      { icon: Building2,  label: 'Departamentos' },
      { icon: Briefcase,  label: 'Cargos'        },
    ],
  },
  {
    kind: 'group',
    icon: Settings2,
    label: 'Configuração do Sistema',
    items: [
      { icon: ListChecks,  label: 'Serviços prestados'      },
      { icon: Tags,        label: 'Tipos de cliente'         },
      { icon: Receipt,     label: 'Tributações'              },
      { icon: ClipboardList,label: 'Checklist padrão'       },
      { icon: RotateCcw,   label: 'Modelos de recorrência'  },
      { icon: Timer,       label: 'SLA'                      },
    ],
  },
  {
    kind: 'group',
    icon: Link2,
    label: 'Integrações',
    items: [
      { icon: PenLine,       label: 'Assinatura eletrônica' },
      { icon: MessageCircle, label: 'WhatsApp'              },
      { icon: HardDrive,     label: 'Google Drive'          },
      { icon: CreditCard,    label: 'Asaas'                 },
      { icon: FilePen,       label: 'Clicksign'             },
    ],
  },
  { kind: 'divider' },
  {
    kind: 'link',
    icon: LifeBuoy,
    label: 'Suporte',
  },
]

// ─── Componente de seção expansível ──────────────────────────────────────────

function GroupSection({ section, defaultOpen = false, onAction }: {
  section: Extract<Section, { kind: 'group' }>
  defaultOpen?: boolean
  onAction?: (actionId: string) => void
}) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div>
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-brand-mint/50 transition-colors group"
      >
        <div className={cn(
          'w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors',
          open ? 'bg-brand-green text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-brand-mint group-hover:text-brand-teal-dark'
        )}>
          <section.icon className="w-3.5 h-3.5" />
        </div>
        <span className={cn('flex-1 text-left text-sm font-medium transition-colors', open ? 'text-brand-teal-dark' : 'text-slate-700')}>
          {section.label}
        </span>
        <ChevronDown className={cn('w-3.5 h-3.5 text-slate-400 transition-transform duration-200', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="ml-4 mr-2 mb-1 border-l-2 border-brand-mint pl-3 space-y-0.5">
          {section.items.map(({ icon: Icon, label, actionId }) => (
            <button
              key={label}
              onClick={() => actionId && onAction?.(actionId)}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-slate-600 hover:bg-brand-mint hover:text-brand-teal-dark transition-colors group/item"
            >
              <Icon className="w-3.5 h-3.5 text-slate-400 flex-shrink-0 group-hover/item:text-brand-teal-dark transition-colors" />
              <span className="flex-1 text-left">{label}</span>
              {actionId && <ChevronRight className="w-3 h-3 text-slate-300 group-hover/item:text-brand-teal/60 transition-colors" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

export function Navbar({ onMenuClick }: NavbarProps) {
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const [dadosPessoaisOpen, setDadosPessoaisOpen] = useState(false)
  const [dadosLoginOpen, setDadosLoginOpen] = useState(false)
  const [prefsOpen, setPrefsOpen] = useState(false)
  const [usuariosOpen, setUsuariosOpen] = useState(false)
  const [dadosEmpresaOpen, setDadosEmpresaOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()
  const location = useLocation()

  const pathParts = location.pathname.split('/').filter(Boolean)
  const crumbs = [
    { label: 'Início', path: '/' },
    ...pathParts.map((part, i) => {
      const path = '/' + pathParts.slice(0, i + 1).join('/')
      return { label: breadcrumbMap[path] || part, path }
    }),
  ]

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function handleAction(actionId: string) {
    setMenuOpen(false)
    if (actionId === 'dados-pessoais') setDadosPessoaisOpen(true)
    if (actionId === 'dados-login')    setDadosLoginOpen(true)
    if (actionId === 'preferencias')   setPrefsOpen(true)
    if (actionId === 'usuarios')       setUsuariosOpen(true)
    if (actionId === 'dados-empresa')  setDadosEmpresaOpen(true)
  }

  return (
    <>
    {dadosPessoaisOpen && (
      <DadosPessoaisModal onClose={() => setDadosPessoaisOpen(false)} />
    )}
    {dadosLoginOpen && (
      <DadosLoginModal onClose={() => setDadosLoginOpen(false)} />
    )}
    {prefsOpen && (
      <PreferenciasModal onClose={() => setPrefsOpen(false)} />
    )}
    {usuariosOpen && (
      <UsuariosModal onClose={() => setUsuariosOpen(false)} />
    )}
    {dadosEmpresaOpen && (
      <DadosEmpresaModal onClose={() => setDadosEmpresaOpen(false)} />
    )}
    <header className="h-14 bg-white border-b border-slate-200 flex items-center px-4 gap-4 sticky top-0 z-10 shadow-sm">
      <button onClick={onMenuClick} className="lg:hidden text-slate-500 hover:text-slate-700 p-1">
        <Menu className="w-5 h-5" />
      </button>

      {/* Breadcrumb */}
      <nav className="hidden md:flex items-center gap-1 text-sm text-slate-500 min-w-0">
        {crumbs.map((crumb, i) => (
          <span key={crumb.path} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="w-3 h-3 flex-shrink-0" />}
            <button
              onClick={() => navigate(crumb.path)}
              className={i === crumbs.length - 1
                ? 'font-semibold text-slate-900 truncate max-w-48'
                : 'hover:text-slate-700 truncate max-w-24'}
            >
              {crumb.label}
            </button>
          </span>
        ))}
      </nav>

      {/* Search */}
      <div className="relative flex-1 max-w-md ml-auto lg:ml-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="Buscar cliente, tarefa, obrigação..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green bg-slate-50"
        />
      </div>

      <div className="flex items-center gap-2 ml-2">
        {/* Notifications */}
        <button className="relative p-2 text-slate-500 hover:text-brand-teal-dark hover:bg-brand-mint rounded-xl transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
        </button>

        {/* Avatar + Dropdown */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen(v => !v)}
            className={cn(
              'flex items-center gap-2 pl-1 pr-2 py-1 rounded-xl transition-colors',
              menuOpen ? 'bg-brand-mint' : 'hover:bg-brand-mint'
            )}
          >
            {/* Avatar ring quando aberto */}
            <div className={cn(
              'w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ring-2 transition-all',
              menuOpen ? 'bg-brand-teal-dark ring-brand-green' : 'bg-brand-green ring-transparent'
            )}>
              VA
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-slate-800 leading-none">Vanessa Alves</p>
              <p className="text-xs text-slate-500 leading-none mt-0.5">Administradora</p>
            </div>
            <ChevronDown className={cn(
              'w-4 h-4 text-slate-400 transition-transform duration-200',
              menuOpen && 'rotate-180'
            )} />
          </button>

          {/* ── Painel do menu ─────────────────────────────────────────── */}
          {menuOpen && (
            <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col">

              {/* Cabeçalho do usuário */}
              <div className="px-4 py-4 border-b border-slate-100 flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #C8EEE9 0%, #f0fdf8 100%)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-brand-teal-dark rounded-full flex items-center justify-center text-white font-bold text-base ring-2 ring-white shadow-md">
                    VA
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-900 text-sm leading-tight">Vanessa Alves</p>
                    <p className="text-xs text-slate-500 truncate">vanessa@escritorio.com.br</p>
                    <span className="mt-1 inline-flex items-center text-xs bg-brand-green/20 text-brand-green-dark font-medium px-2 py-0.5 rounded-full">
                      Administradora
                    </span>
                  </div>
                </div>
              </div>

              {/* Itens de menu */}
              <div className="overflow-y-auto flex-1 py-1.5" style={{ maxHeight: 'calc(100vh - 160px)' }}>
                {menuStructure.map((section, i) => {
                  if (section.kind === 'divider') {
                    return <div key={i} className="my-1.5 border-t border-slate-100 mx-4" />
                  }
                  if (section.kind === 'link') {
                    const Icon = section.icon
                    const isSupport = section.label === 'Suporte'
                    return (
                      <button
                        key={i}
                        onClick={() => setMenuOpen(false)}
                        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-brand-mint/50 transition-colors group"
                      >
                        <div className="w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-mint group-hover:text-brand-teal-dark transition-colors">
                          <Icon className={cn('w-3.5 h-3.5', isSupport ? 'text-slate-500' : 'text-brand-teal-dark')} />
                        </div>
                        <span className="text-sm font-medium text-slate-700 group-hover:text-brand-teal-dark transition-colors">
                          {section.label}
                        </span>
                        <ChevronRight className="w-3.5 h-3.5 text-slate-300 ml-auto group-hover:text-brand-teal/60 transition-colors" />
                      </button>
                    )
                  }
                  return (
                    <GroupSection key={i} section={section} onAction={handleAction} />
                  )
                })}
              </div>

              {/* Sair */}
              <div className="border-t border-slate-100 p-2 flex-shrink-0">
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors font-medium group"
                >
                  <div className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center flex-shrink-0 group-hover:bg-red-100 transition-colors">
                    <LogOut className="w-3.5 h-3.5" />
                  </div>
                  Sair da conta
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
    </>
  )
}
