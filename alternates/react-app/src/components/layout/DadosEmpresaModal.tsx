import { useState, useRef } from 'react'
import {
  X, Building2, Upload, Globe, Mail, Phone, MapPin,
  Save, Trash2, MessageCircle, Search,
} from 'lucide-react'
import { cn } from '../../lib/utils'

interface DadosEmpresaModalProps {
  onClose: () => void
}

interface DadosEmpresa {
  nome: string
  cnpj: string
  email: string
  telefone: string
  whatsapp: string
  site: string
  instagram: string
  linkedin: string
  facebook: string
  cep: string
  logradouro: string
  numero: string
  complemento: string
  bairro: string
  cidade: string
  estado: string
  logo: string
}

const STORAGE_KEY = 'facilite_dados_empresa'

const inicial: DadosEmpresa = {
  nome: 'Facilite Contábil', cnpj: '', email: '', telefone: '', whatsapp: '',
  site: '', instagram: '', linkedin: '', facebook: '',
  cep: '', logradouro: '', numero: '', complemento: '', bairro: '', cidade: '', estado: '',
  logo: '',
}

function formatCNPJ(v: string) {
  return v.replace(/\D/g, '').slice(0, 14)
    .replace(/(\d{2})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2')
}

function formatPhone(v: string) {
  const d = v.replace(/\D/g, '').slice(0, 11)
  if (d.length <= 10) return d.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3')
  return d.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
}

export function DadosEmpresaModal({ onClose }: DadosEmpresaModalProps) {
  const [dados, setDados] = useState<DadosEmpresa>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? { ...inicial, ...JSON.parse(saved) } : inicial
    } catch { return inicial }
  })
  const [saved, setSaved] = useState(false)
  const [buscandoCep, setBuscandoCep] = useState(false)
  const [buscandoCnpj, setBuscandoCnpj] = useState(false)
  const [erroCnpj, setErroCnpj] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  const set = (k: keyof DadosEmpresa) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setDados(d => ({ ...d, [k]: e.target.value }))

  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = ev => setDados(d => ({ ...d, logo: ev.target?.result as string }))
    reader.readAsDataURL(file)
  }

  function removerLogo() {
    setDados(d => ({ ...d, logo: '' }))
    if (fileRef.current) fileRef.current.value = ''
  }

  async function buscarCnpj() {
    const cnpj = dados.cnpj.replace(/\D/g, '')
    if (cnpj.length !== 14) return
    setBuscandoCnpj(true)
    setErroCnpj('')
    try {
      const res = await fetch(`https://brasilapi.com.br/api/cnpj/v1/${cnpj}`)
      if (!res.ok) throw new Error()
      const d = await res.json()
      const telefone = d.ddd_telefone_1
        ? formatPhone((d.ddd_telefone_1 as string).replace(/\D/g, ''))
        : ''
      setDados(prev => ({
        ...prev,
        nome: d.razao_social || prev.nome,
        email: d.email?.toLowerCase() || prev.email,
        telefone: telefone || prev.telefone,
        logradouro: d.logradouro
          ? `${d.descricao_tipo_de_logradouro || ''} ${d.logradouro}`.trim()
          : prev.logradouro,
        numero: d.numero || prev.numero,
        complemento: d.complemento || prev.complemento,
        bairro: d.bairro || prev.bairro,
        cidade: d.municipio || prev.cidade,
        estado: d.uf || prev.estado,
        cep: d.cep
          ? (d.cep as string).replace(/\D/g, '').replace(/(\d{5})(\d)/, '$1-$2')
          : prev.cep,
      }))
    } catch {
      setErroCnpj('CNPJ não encontrado ou inválido.')
    } finally {
      setBuscandoCnpj(false)
    }
  }

  async function buscarCep() {
    const cep = dados.cep.replace(/\D/g, '')
    if (cep.length !== 8) return
    setBuscandoCep(true)
    try {
      const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
      const data = await res.json()
      if (!data.erro) {
        setDados(d => ({
          ...d,
          logradouro: data.logradouro || '',
          bairro: data.bairro || '',
          cidade: data.localidade || '',
          estado: data.uf || '',
        }))
      }
    } catch { /* silencioso */ } finally { setBuscandoCep(false) }
  }

  function salvar() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dados))
    window.dispatchEvent(new Event('empresa_atualizada'))
    setSaved(true)
    setTimeout(() => { setSaved(false); onClose() }, 1200)
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="pointer-events-auto bg-white rounded-2xl shadow-2xl w-full max-w-2xl flex flex-col overflow-hidden"
          style={{ maxHeight: '90vh' }}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #C8EEE9 0%, #f0fdf8 100%)' }}>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-brand-teal-dark rounded-xl flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">Dados da Empresa</h2>
                <p className="text-xs text-slate-500">Informações do escritório contábil</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-white/60 rounded-xl transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Conteúdo */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">

            {/* Logo */}
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Logo da Empresa</p>
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-center overflow-hidden flex-shrink-0">
                  {dados.logo
                    ? <img src={dados.logo} alt="Logo" className="w-full h-full object-contain p-1" />
                    : <Building2 className="w-8 h-8 text-slate-300" />
                  }
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-600 mb-2">
                    Aparece no sidebar ao lado do nome do escritório.
                  </p>
                  <p className="text-xs text-slate-400 mb-3">PNG, SVG — máx. 2MB · Fundo transparente recomendado</p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => fileRef.current?.click()}
                      className="flex items-center gap-1.5 px-3 py-2 bg-brand-green hover:bg-brand-green-dark text-white text-xs font-medium rounded-xl transition-colors"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      {dados.logo ? 'Trocar logo' : 'Enviar logo'}
                    </button>
                    {dados.logo && (
                      <button onClick={removerLogo}
                        className="flex items-center gap-1.5 px-3 py-2 text-xs text-red-500 hover:bg-red-50 border border-red-200 rounded-xl transition-colors">
                        <Trash2 className="w-3.5 h-3.5" /> Remover
                      </button>
                    )}
                  </div>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                </div>
              </div>
            </div>

            {/* Dados básicos */}
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Identificação</p>
              <div className="grid grid-cols-2 gap-3">

                {/* CNPJ com busca */}
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    CNPJ
                    {buscandoCnpj && <span className="ml-2 text-xs font-normal text-brand-teal-dark animate-pulse">Consultando Receita Federal...</span>}
                    {!buscandoCnpj && erroCnpj && <span className="ml-2 text-xs font-normal text-red-500">{erroCnpj}</span>}
                  </label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <input
                        value={dados.cnpj}
                        onChange={e => {
                          const formatted = formatCNPJ(e.target.value)
                          setDados(d => ({ ...d, cnpj: formatted }))
                          setErroCnpj('')
                        }}
                        onKeyDown={e => e.key === 'Enter' && buscarCnpj()}
                        placeholder="00.000.000/0001-00"
                        className={cn(
                          'w-full px-3 py-2.5 text-sm border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green',
                          erroCnpj ? 'border-red-300' : 'border-slate-200'
                        )}
                      />
                    </div>
                    <button
                      onClick={buscarCnpj}
                      disabled={buscandoCnpj || dados.cnpj.replace(/\D/g,'').length !== 14}
                      className={cn(
                        'flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex-shrink-0',
                        buscandoCnpj
                          ? 'bg-slate-100 text-slate-400 cursor-wait'
                          : dados.cnpj.replace(/\D/g,'').length === 14
                            ? 'bg-brand-green hover:bg-brand-green-dark text-white'
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      )}
                    >
                      {buscandoCnpj
                        ? <div className="w-4 h-4 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                        : <Search className="w-4 h-4" />
                      }
                      {buscandoCnpj ? 'Buscando...' : 'Buscar'}
                    </button>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">Digite o CNPJ e clique em Buscar ou pressione Enter — os dados serão preenchidos automaticamente.</p>
                </div>

                {/* Nome do escritório */}
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Nome do escritório *</label>
                  <input value={dados.nome} onChange={set('nome')} placeholder="Preenchido automaticamente pelo CNPJ"
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>

              </div>
            </div>

            {/* Contato */}
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Contato</p>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> E-mail</span>
                  </label>
                  <input value={dados.email} onChange={set('email')} type="email" placeholder="contato@escritorio.com.br"
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> Site</span>
                  </label>
                  <input value={dados.site} onChange={set('site')} placeholder="www.escritorio.com.br"
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> Telefone</span>
                  </label>
                  <input
                    value={dados.telefone}
                    onChange={e => setDados(d => ({ ...d, telefone: formatPhone(e.target.value) }))}
                    placeholder="(11) 3344-5500"
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" /> WhatsApp</span>
                  </label>
                  <input
                    value={dados.whatsapp}
                    onChange={e => setDados(d => ({ ...d, whatsapp: formatPhone(e.target.value) }))}
                    placeholder="(11) 99999-0000"
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green"
                  />
                </div>
              </div>
            </div>

            {/* Redes sociais */}
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Redes Sociais</p>
              <div className="grid grid-cols-1 gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)' }}>
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                  </div>
                  <input value={dados.instagram} onChange={set('instagram')} placeholder="@escritorio"
                    className="flex-1 px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#0A66C2] flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                  <input value={dados.linkedin} onChange={set('linkedin')} placeholder="linkedin.com/company/escritorio"
                    className="flex-1 px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#1877F2] flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </div>
                  <input value={dados.facebook} onChange={set('facebook')} placeholder="facebook.com/escritorio"
                    className="flex-1 px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
              </div>
            </div>

            {/* Endereço */}
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Endereço</span>
              </p>
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">CEP</label>
                  <input
                    value={dados.cep}
                    onChange={e => setDados(d => ({ ...d, cep: e.target.value.replace(/\D/g, '').slice(0, 8).replace(/(\d{5})(\d)/, '$1-$2') }))}
                    onBlur={buscarCep}
                    placeholder="00000-000"
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green"
                  />
                  {buscandoCep && <p className="text-xs text-slate-400 mt-1">Buscando...</p>}
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Logradouro</label>
                  <input value={dados.logradouro} onChange={set('logradouro')} placeholder="Rua, Avenida..."
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Número</label>
                  <input value={dados.numero} onChange={set('numero')} placeholder="123"
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Complemento</label>
                  <input value={dados.complemento} onChange={set('complemento')} placeholder="Sala 101, Andar 3..."
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Bairro</label>
                  <input value={dados.bairro} onChange={set('bairro')} placeholder="Centro"
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Cidade</label>
                  <input value={dados.cidade} onChange={set('cidade')} placeholder="São Paulo"
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">Estado</label>
                  <input value={dados.estado} onChange={set('estado')} placeholder="SP" maxLength={2}
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green uppercase" />
                </div>
              </div>
            </div>

          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 bg-slate-50/60 flex-shrink-0">
            <button onClick={onClose}
              className="px-4 py-2 text-sm text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors">
              Cancelar
            </button>
            <button
              onClick={salvar}
              disabled={!dados.nome}
              className={cn(
                'flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-medium transition-all shadow-sm',
                saved
                  ? 'bg-brand-green-dark text-white'
                  : !dados.nome
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-brand-green hover:bg-brand-green-dark text-white'
              )}
            >
              <Save className="w-4 h-4" />
              {saved ? 'Salvo!' : 'Salvar dados'}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
