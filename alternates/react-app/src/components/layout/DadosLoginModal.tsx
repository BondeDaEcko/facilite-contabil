import { useState } from 'react'
import {
  X, KeyRound, Mail, Eye, EyeOff, ShieldCheck, ShieldOff,
  Smartphone, Monitor, Globe, Clock, LogOut, Save,
  AlertTriangle, CheckCircle2, Copy, RefreshCw,
} from 'lucide-react'
import { cn } from '../../lib/utils'

interface DadosLoginModalProps {
  onClose: () => void
}

// ─── Sessões ativas mock ──────────────────────────────────────────────────────

const sessoesAtivas = [
  {
    id: 1,
    dispositivo: 'Chrome — Windows 11',
    icon: Monitor,
    ip: '189.28.104.xx',
    local: 'Belo Horizonte, MG',
    ultimo: 'Agora',
    atual: true,
  },
  {
    id: 2,
    dispositivo: 'Safari — iPhone 15',
    icon: Smartphone,
    ip: '177.92.31.xx',
    local: 'Belo Horizonte, MG',
    ultimo: 'Hoje, 09:41',
    atual: false,
  },
  {
    id: 3,
    dispositivo: 'Chrome — macOS',
    icon: Globe,
    ip: '201.48.77.xx',
    local: 'São Paulo, SP',
    ultimo: '28/05, 14:22',
    atual: false,
  },
]

// ─── Helpers ──────────────────────────────────────────────────────────────────

const inputCls =
  'w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green focus:border-transparent bg-white placeholder:text-slate-300 transition-shadow'

function PasswordInput({
  label,
  placeholder,
  value,
  onChange,
  hint,
}: {
  label: string
  placeholder?: string
  value: string
  onChange: (v: string) => void
  hint?: string
}) {
  const [show, setShow] = useState(false)
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">{label}</label>
      <div className="relative">
        <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
        <input
          type={show ? 'text' : 'password'}
          className={cn(inputCls, 'pl-9 pr-10')}
          placeholder={placeholder ?? '••••••••'}
          value={value}
          onChange={e => onChange(e.target.value)}
        />
        <button
          type="button"
          onClick={() => setShow(v => !v)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      {hint && <p className="text-xs text-slate-400 mt-0.5">{hint}</p>}
    </div>
  )
}

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: 'Mínimo 8 caracteres',    ok: password.length >= 8 },
    { label: 'Letra maiúscula',         ok: /[A-Z]/.test(password) },
    { label: 'Letra minúscula',         ok: /[a-z]/.test(password) },
    { label: 'Número',                  ok: /\d/.test(password) },
    { label: 'Caractere especial',      ok: /[^A-Za-z0-9]/.test(password) },
  ]
  const score = checks.filter(c => c.ok).length
  const barColor =
    score <= 1 ? 'bg-red-500' :
    score <= 2 ? 'bg-orange-400' :
    score <= 3 ? 'bg-amber-400' :
    score <= 4 ? 'bg-brand-teal' :
                 'bg-brand-green'
  const label =
    score <= 1 ? 'Muito fraca' :
    score <= 2 ? 'Fraca' :
    score <= 3 ? 'Razoável' :
    score <= 4 ? 'Boa' : 'Forte'

  if (!password) return null

  return (
    <div className="mt-2 space-y-2">
      {/* Barra de força */}
      <div className="flex items-center gap-2">
        <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden flex gap-0.5">
          {[1, 2, 3, 4, 5].map(i => (
            <div
              key={i}
              className={cn('flex-1 h-full rounded-full transition-all duration-300', i <= score ? barColor : 'bg-transparent')}
            />
          ))}
        </div>
        <span className={cn('text-xs font-semibold flex-shrink-0',
          score <= 2 ? 'text-red-500' : score <= 3 ? 'text-amber-500' : 'text-brand-green-dark'
        )}>
          {label}
        </span>
      </div>
      {/* Checklist */}
      <div className="grid grid-cols-2 gap-1">
        {checks.map(({ label: lbl, ok }) => (
          <div key={lbl} className="flex items-center gap-1.5">
            <CheckCircle2 className={cn('w-3 h-3 flex-shrink-0', ok ? 'text-brand-green' : 'text-slate-200')} />
            <span className={cn('text-xs', ok ? 'text-slate-600' : 'text-slate-400')}>{lbl}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────

type Tab = 'email' | 'senha' | '2fa' | 'sessoes'

const tabs: { id: Tab; label: string }[] = [
  { id: 'email',   label: 'E-mail de acesso' },
  { id: 'senha',   label: 'Senha'            },
  { id: '2fa',     label: 'Autenticação 2FA' },
  { id: 'sessoes', label: 'Sessões ativas'   },
]

// ─── Componente principal ─────────────────────────────────────────────────────

export function DadosLoginModal({ onClose }: DadosLoginModalProps) {
  const [activeTab, setActiveTab] = useState<Tab>('email')

  // e-mail
  const [emailAtual]  = useState('vanessa@escritorio.com.br')
  const [emailNovo, setEmailNovo]   = useState('')
  const [senhaConfEmail, setSenhaConfEmail] = useState('')
  const [emailSaved, setEmailSaved] = useState(false)

  // senha
  const [senhaAtual, setSenhaAtual]   = useState('')
  const [senhaNova, setSenhaNova]     = useState('')
  const [senhaConf, setSenhaConf]     = useState('')
  const [senhaSaved, setSenhaSaved]   = useState(false)

  // 2fa
  const [twoFaAtivo, setTwoFaAtivo] = useState(false)
  const [twoFaStep, setTwoFaStep]   = useState<'off' | 'qr' | 'confirm'>('off')
  const [codigoInput, setCodigoInput] = useState('')
  const codigoQR = '237841'   // mock

  function handleSaveEmail() {
    setEmailSaved(true)
    setTimeout(() => setEmailSaved(false), 1800)
  }

  function handleSaveSenha() {
    setSenhaSaved(true)
    setTimeout(() => { setSenhaSaved(false); setSenhaAtual(''); setSenhaNova(''); setSenhaConf('') }, 1800)
  }

  function handleActivate2FA() {
    if (twoFaStep === 'off') { setTwoFaStep('qr'); return }
    if (twoFaStep === 'qr')  { setTwoFaStep('confirm'); return }
    if (codigoInput === codigoQR) { setTwoFaAtivo(true); setTwoFaStep('off'); setCodigoInput('') }
  }

  const senhaMatch  = senhaNova && senhaConf && senhaNova === senhaConf
  const senhaDiff   = senhaNova && senhaConf && senhaNova !== senhaConf

  return (
    <>
      {/* Overlay */}
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className="pointer-events-auto bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col overflow-hidden"
          style={{ maxHeight: '90vh' }}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-6 py-4 border-b border-slate-100 flex-shrink-0"
            style={{ background: 'linear-gradient(135deg, #C8EEE9 0%, #f0fdf8 100%)' }}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-brand-teal-dark rounded-xl flex items-center justify-center">
                <KeyRound className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900 text-base">Dados de Login</h2>
                <p className="text-xs text-slate-500">Segurança e acesso à conta</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-white/70 rounded-xl transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Abas */}
          <div className="flex border-b border-slate-100 bg-white flex-shrink-0 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'flex-shrink-0 px-4 py-3 text-xs font-semibold transition-colors border-b-2 -mb-px whitespace-nowrap',
                  activeTab === tab.id
                    ? 'text-brand-teal-dark border-brand-green'
                    : 'text-slate-500 border-transparent hover:text-slate-700 hover:border-slate-200'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Conteúdo */}
          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

            {/* ── E-MAIL ── */}
            {activeTab === 'email' && (
              <>
                {/* E-mail atual */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 flex items-center gap-3">
                  <Mail className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-slate-400 font-medium">E-mail atual</p>
                    <p className="text-sm font-semibold text-slate-800 truncate">{emailAtual}</p>
                  </div>
                  <span className="flex-shrink-0 text-xs bg-brand-mint text-brand-teal-dark font-medium px-2 py-0.5 rounded-full">
                    Verificado
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                      Novo e-mail <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
                      <input
                        type="email"
                        className={cn(inputCls, 'pl-9')}
                        placeholder="novo@escritorio.com.br"
                        value={emailNovo}
                        onChange={e => setEmailNovo(e.target.value)}
                      />
                    </div>
                  </div>

                  <PasswordInput
                    label="Confirmar com senha atual *"
                    placeholder="Sua senha atual"
                    value={senhaConfEmail}
                    onChange={setSenhaConfEmail}
                    hint="Para alterar o e-mail é necessário confirmar sua senha."
                  />
                </div>

                <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-2 text-xs text-amber-700">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  Após a alteração, você receberá um e-mail de confirmação no endereço novo. O acesso continuará pelo e-mail atual até a confirmação.
                </div>
              </>
            )}

            {/* ── SENHA ── */}
            {activeTab === 'senha' && (
              <div className="space-y-4">
                <PasswordInput
                  label="Senha atual *"
                  value={senhaAtual}
                  onChange={setSenhaAtual}
                />

                <div className="border-t border-slate-100 pt-4 space-y-4">
                  <PasswordInput
                    label="Nova senha *"
                    value={senhaNova}
                    onChange={setSenhaNova}
                  />
                  <PasswordStrength password={senhaNova} />

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">
                      Confirmar nova senha <span className="text-red-400">*</span>
                    </label>
                    <div className="relative">
                      <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 pointer-events-none" />
                      <input
                        type="password"
                        className={cn(
                          inputCls, 'pl-9 pr-9',
                          senhaMatch ? 'border-brand-green ring-1 ring-brand-green/30' : '',
                          senhaDiff  ? 'border-red-400 ring-1 ring-red-200' : ''
                        )}
                        placeholder="••••••••"
                        value={senhaConf}
                        onChange={e => setSenhaConf(e.target.value)}
                      />
                      {senhaMatch && (
                        <CheckCircle2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-green pointer-events-none" />
                      )}
                    </div>
                    {senhaDiff && (
                      <p className="text-xs text-red-500 mt-0.5 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" /> As senhas não coincidem.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ── 2FA ── */}
            {activeTab === '2fa' && (
              <div className="space-y-4">
                {/* Status atual */}
                <div className={cn(
                  'rounded-xl border p-4 flex items-center gap-3',
                  twoFaAtivo ? 'bg-brand-mint border-brand-teal/30' : 'bg-slate-50 border-slate-200'
                )}>
                  {twoFaAtivo
                    ? <ShieldCheck className="w-8 h-8 text-brand-green flex-shrink-0" />
                    : <ShieldOff className="w-8 h-8 text-slate-300 flex-shrink-0" />
                  }
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900 text-sm">
                      {twoFaAtivo ? 'Autenticação ativa' : 'Autenticação desativada'}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {twoFaAtivo
                        ? 'Sua conta está protegida com verificação em dois fatores.'
                        : 'Ative para aumentar a segurança da sua conta.'}
                    </p>
                  </div>
                  <span className={cn(
                    'text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0',
                    twoFaAtivo ? 'bg-brand-green text-white' : 'bg-slate-200 text-slate-500'
                  )}>
                    {twoFaAtivo ? 'Ativo' : 'Inativo'}
                  </span>
                </div>

                {/* Fluxo de ativação */}
                {!twoFaAtivo && twoFaStep === 'off' && (
                  <div className="space-y-3">
                    <p className="text-sm text-slate-600">
                      Use um aplicativo autenticador como <strong>Google Authenticator</strong> ou <strong>Authy</strong> para gerar códigos de verificação.
                    </p>
                    <button
                      onClick={handleActivate2FA}
                      className="w-full py-2.5 bg-brand-green hover:bg-brand-green-dark text-white rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      <ShieldCheck className="w-4 h-4" />
                      Ativar autenticação em dois fatores
                    </button>
                  </div>
                )}

                {twoFaStep === 'qr' && (
                  <div className="space-y-4">
                    <p className="text-sm text-slate-600">
                      Escaneie o QR Code abaixo com seu aplicativo autenticador:
                    </p>
                    {/* QR Code simulado */}
                    <div className="flex flex-col items-center gap-3 p-5 bg-slate-50 rounded-xl border border-slate-200">
                      <div className="w-36 h-36 bg-white border-2 border-brand-teal-dark rounded-xl flex items-center justify-center">
                        <div className="grid grid-cols-7 gap-0.5 w-28 h-28">
                          {Array.from({ length: 49 }, (_, i) => (
                            <div key={i} className={cn(
                              'rounded-sm',
                              Math.random() > 0.5 || [0,1,2,3,4,5,6,7,14,21,28,35,42,43,44,45,46,47,48].includes(i)
                                ? 'bg-brand-teal-dark' : 'bg-transparent'
                            )} />
                          ))}
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-slate-500 mb-1">Ou insira o código manualmente:</p>
                        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-1.5">
                          <code className="text-xs font-mono text-brand-teal-dark tracking-widest">LCPRO-7X4K2-9MNQ1</code>
                          <button className="text-slate-400 hover:text-brand-teal-dark transition-colors">
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={handleActivate2FA}
                      className="w-full py-2.5 bg-brand-green hover:bg-brand-green-dark text-white rounded-xl text-sm font-medium transition-colors"
                    >
                      Já escaneei — Próximo passo
                    </button>
                  </div>
                )}

                {twoFaStep === 'confirm' && (
                  <div className="space-y-4">
                    <p className="text-sm text-slate-600">
                      Digite o código de 6 dígitos gerado pelo seu aplicativo autenticador para confirmar:
                    </p>
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Código de verificação</label>
                      <input
                        type="text"
                        maxLength={6}
                        className={cn(inputCls, 'text-center text-xl tracking-[0.5em] font-mono')}
                        placeholder="000000"
                        value={codigoInput}
                        onChange={e => setCodigoInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      />
                      <p className="text-xs text-slate-400 text-center mt-1">
                        Código mock para teste: <strong className="text-brand-teal-dark">{codigoQR}</strong>
                      </p>
                    </div>
                    <button
                      onClick={handleActivate2FA}
                      disabled={codigoInput.length < 6}
                      className="w-full py-2.5 bg-brand-green hover:bg-brand-green-dark disabled:bg-slate-200 disabled:text-slate-400 text-white rounded-xl text-sm font-medium transition-colors"
                    >
                      Confirmar e ativar
                    </button>
                    <button
                      onClick={() => setTwoFaStep('qr')}
                      className="w-full py-2 text-xs text-slate-400 hover:text-slate-600 flex items-center justify-center gap-1 transition-colors"
                    >
                      <RefreshCw className="w-3 h-3" /> Voltar e escanear novamente
                    </button>
                  </div>
                )}

                {twoFaAtivo && (
                  <button
                    onClick={() => { setTwoFaAtivo(false); setTwoFaStep('off') }}
                    className="w-full py-2.5 border border-red-200 text-red-600 hover:bg-red-50 rounded-xl text-sm font-medium transition-colors"
                  >
                    Desativar autenticação em dois fatores
                  </button>
                )}
              </div>
            )}

            {/* ── SESSÕES ATIVAS ── */}
            {activeTab === 'sessoes' && (
              <div className="space-y-3">
                <p className="text-xs text-slate-500">
                  {sessoesAtivas.length} sessão{sessoesAtivas.length !== 1 ? 'ões' : ''} ativa{sessoesAtivas.length !== 1 ? 's' : ''} encontrada{sessoesAtivas.length !== 1 ? 's' : ''}.
                </p>

                {sessoesAtivas.map(s => {
                  const Icon = s.icon
                  return (
                    <div
                      key={s.id}
                      className={cn(
                        'flex items-center gap-3 p-4 rounded-xl border transition-colors',
                        s.atual
                          ? 'border-brand-teal/40 bg-brand-mint/30'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      )}
                    >
                      <div className={cn(
                        'w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0',
                        s.atual ? 'bg-brand-green text-white' : 'bg-slate-100 text-slate-500'
                      )}>
                        <Icon className="w-4 h-4" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-medium text-slate-800 truncate">{s.dispositivo}</p>
                          {s.atual && (
                            <span className="text-xs bg-brand-green text-white px-1.5 py-0.5 rounded-full font-medium flex-shrink-0">
                              Esta sessão
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-3 mt-0.5">
                          <span className="text-xs text-slate-400 flex items-center gap-1">
                            <Globe className="w-3 h-3" />{s.ip}
                          </span>
                          <span className="text-xs text-slate-400">{s.local}</span>
                          <span className="text-xs text-slate-400 flex items-center gap-1">
                            <Clock className="w-3 h-3" />{s.ultimo}
                          </span>
                        </div>
                      </div>

                      {!s.atual && (
                        <button className="flex-shrink-0 p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Encerrar sessão">
                          <LogOut className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  )
                })}

                <button className="w-full py-2.5 border border-red-200 text-red-600 hover:bg-red-50 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-2 mt-2">
                  <LogOut className="w-4 h-4" />
                  Encerrar todas as outras sessões
                </button>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50/60 flex-shrink-0">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Cancelar
            </button>

            {(activeTab === 'email' || activeTab === 'senha') && (
              <button
                onClick={activeTab === 'email' ? handleSaveEmail : handleSaveSenha}
                disabled={
                  (activeTab === 'email' && (!emailNovo || !senhaConfEmail)) ||
                  (activeTab === 'senha' && (!senhaAtual || !senhaMatch))
                }
                className={cn(
                  'flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-medium transition-all shadow-sm',
                  (emailSaved || senhaSaved)
                    ? 'bg-brand-green-dark text-white'
                    : 'bg-brand-green hover:bg-brand-green-dark text-white disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none'
                )}
              >
                <Save className="w-4 h-4" />
                {(emailSaved || senhaSaved) ? 'Salvo!' : 'Salvar alterações'}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
