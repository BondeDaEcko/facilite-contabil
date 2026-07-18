import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Users, TrendingUp, Rocket, Building2,
  CheckSquare, Globe, UserCircle, DollarSign, BarChart3,
  Brain, X, ChevronRight,
} from 'lucide-react'
import { cn } from '../../lib/utils'

const STORAGE_KEY = 'facilite_dados_empresa'

function useEmpresa() {
  const [empresa, setEmpresa] = useState<{ nome: string; logo: string }>(() => {
    try {
      const s = localStorage.getItem(STORAGE_KEY)
      const d = s ? JSON.parse(s) : {}
      return { nome: d.nome || 'Facilite Contábil', logo: d.logo || '' }
    } catch { return { nome: 'Facilite Contábil', logo: '' } }
  })

  useEffect(() => {
    function atualizar() {
      try {
        const s = localStorage.getItem(STORAGE_KEY)
        const d = s ? JSON.parse(s) : {}
        setEmpresa({ nome: d.nome || 'Facilite Contábil', logo: d.logo || '' })
      } catch { /* silencioso */ }
    }
    window.addEventListener('empresa_atualizada', atualizar)
    return () => window.removeEventListener('empresa_atualizada', atualizar)
  }, [])

  return empresa
}

interface SidebarProps {
  open: boolean
  onClose: () => void
}

const navLinks = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/clientes', icon: Users, label: 'Clientes' },
  { to: '/comercial', icon: TrendingUp, label: 'Comercial' },
  { to: '/implantacao', icon: Rocket, label: 'Implantação' },
  { to: '/departamentos', icon: Building2, label: 'Departamentos' },
  { to: '/tarefas', icon: CheckSquare, label: 'Tarefas' },
  { to: '/portal-cliente', icon: Globe, label: 'Portal do Cliente' },
  { to: '/portal-funcionario', icon: UserCircle, label: 'Portal do Funcionário' },
  { to: '/financeiro', icon: DollarSign, label: 'Financeiro' },
  { to: '/gestao', icon: BarChart3, label: 'Gestão' },
  { to: '/central-inteligencia', icon: Brain, label: 'Central de Inteligência', highlight: true },
]

export function Sidebar({ open, onClose }: SidebarProps) {
  const empresa = useEmpresa()

  return (
    <>
      {open && (
        <div className="fixed inset-0 bg-black/60 z-20 lg:hidden" onClick={onClose} />
      )}

      <aside className={cn(
        'fixed top-0 left-0 h-full w-64 z-30 flex flex-col transition-transform duration-300',
        'bg-brand-sidebar text-white',
        open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
          <div className="w-9 h-9 bg-brand-green rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg overflow-hidden">
            {empresa.logo
              ? <img src={empresa.logo} alt="Logo" className="w-full h-full object-contain p-0.5" />
              : <BarChart3 className="w-5 h-5 text-white" />
            }
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm text-white leading-tight truncate">{empresa.nome}</p>
            <p className="text-xs text-white/50">Gestão Contábil</p>
          </div>
          <button onClick={onClose} className="lg:hidden text-white/50 hover:text-white p-1">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          <div className="space-y-0.5">
            {navLinks.map(({ to, icon: Icon, label, end, highlight }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group relative',
                    isActive
                      ? highlight
                        ? 'bg-brand-teal text-white shadow-lg shadow-black/20'
                        : 'bg-brand-green text-white shadow-lg shadow-black/20'
                      : highlight
                        ? 'text-brand-teal hover:bg-white/10 hover:text-white'
                        : 'text-white/60 hover:bg-white/10 hover:text-white'
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <div className={cn(
                        'absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full',
                        highlight ? 'bg-brand-teal' : 'bg-brand-mint'
                      )} />
                    )}
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <span className="flex-1">{label}</span>
                    {!isActive && (
                      <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-40 transition-opacity" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
            <span className="text-xs text-white/40">Sistema online · v1.0</span>
          </div>
        </div>
      </aside>
    </>
  )
}
