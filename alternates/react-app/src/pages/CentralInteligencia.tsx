import {
  Brain, AlertTriangle, Clock, Calendar, Users, DollarSign,
  UserCircle, Building2, FileCheck, KeyRound, FileText,
  MessageSquare, Zap, TrendingUp, ArrowRight,
} from 'lucide-react'
import { cn } from '../lib/utils'

interface AlertItem {
  titulo: string
  detalhe: string
  urgencia: 'critica' | 'alta' | 'media' | 'info'
  acao?: string
}

const alertasCriticos: AlertItem[] = [
  { titulo: 'DCTF vence HOJE', detalhe: 'Empresa ABC Ltda · Prazo: 23:59', urgencia: 'critica', acao: 'Ver tarefa' },
  { titulo: 'DCTF vence HOJE', detalhe: 'Comércio XYZ · Prazo: 23:59', urgencia: 'critica', acao: 'Ver tarefa' },
  { titulo: 'PGDAS-D vence HOJE', detalhe: 'MEI João Pereira · Prazo: 23:59', urgencia: 'critica', acao: 'Ver tarefa' },
]

const secoes = [
  {
    id: 'tarefas_atrasadas', icon: AlertTriangle, titulo: 'Tarefas Atrasadas', headerCls: 'bg-red-50 border-red-200 text-red-700',
    items: [
      { titulo: 'DCTF — Empresa ABC', detalhe: 'Ana Costa · Fiscal · Atrasada há 2 dias', urgencia: 'critica' as const },
      { titulo: 'Folha Março — Serviços Tech', detalhe: 'Carla Souza · Pessoal · Atrasada há 5 dias', urgencia: 'critica' as const },
    ],
  },
  {
    id: 'vencendo_hoje', icon: Clock, titulo: 'Vencem Hoje', headerCls: 'bg-orange-50 border-orange-200 text-orange-700',
    items: [
      { titulo: 'PGDAS-D — MEI Silva', detalhe: 'Bruno Lima · Fiscal', urgencia: 'alta' as const },
      { titulo: 'Guia FGTS — 3 clientes', detalhe: 'Carla Souza · Pessoal', urgencia: 'alta' as const },
    ],
  },
  {
    id: 'vencendo_semana', icon: Calendar, titulo: 'Vencem na Semana', headerCls: 'bg-amber-50 border-amber-200 text-amber-700',
    items: [
      { titulo: 'SPED Fiscal — Comércio XYZ', detalhe: '15/06 · Ana Costa · Fiscal', urgencia: 'media' as const },
      { titulo: 'REINF — 14 clientes', detalhe: '15/06 · Departamento Fiscal', urgencia: 'media' as const },
      { titulo: 'EFD-ICMS — Tech Ltda', detalhe: '17/06 · Ana Costa · Fiscal', urgencia: 'media' as const },
    ],
  },
  {
    id: 'clientes_pendencias', icon: Users, titulo: 'Clientes com Pendências', headerCls: 'bg-brand-mint border-brand-teal/30 text-brand-teal-dark',
    items: [
      { titulo: 'Restaurante Bom Sabor', detalhe: 'Aguardando documentos para abertura', urgencia: 'media' as const },
      { titulo: 'Clínica Dr. Paulo', detalhe: 'Certidão vencida há 3 dias', urgencia: 'alta' as const },
    ],
  },
  {
    id: 'inadimplentes', icon: DollarSign, titulo: 'Clientes Inadimplentes', headerCls: 'bg-red-50 border-red-200 text-red-700',
    items: [
      { titulo: 'Serviços Tech Ltda', detalhe: 'R$ 3.200 · Vencido em 05/05 · 26 dias', urgencia: 'critica' as const },
      { titulo: 'Auto Peças Irmãos', detalhe: 'R$ 1.400 · Vencido em 10/05 · 21 dias', urgencia: 'alta' as const },
    ],
  },
  {
    id: 'sobrecarga', icon: UserCircle, titulo: 'Funcionários Sobrecarregados', headerCls: 'bg-[#EEF3FF] border-brand-blue/30 text-brand-blue',
    items: [
      { titulo: 'Ana Costa — Fiscal', detalhe: '14 tarefas abertas · 3 atrasadas', urgencia: 'alta' as const },
      { titulo: 'Elisa Martins — Legalização', detalhe: '10 tarefas abertas · 2 atrasadas', urgencia: 'media' as const },
    ],
  },
  {
    id: 'gargalos', icon: Building2, titulo: 'Setores com Gargalo', headerCls: 'bg-orange-50 border-orange-200 text-orange-700',
    items: [
      { titulo: 'Fiscal', detalhe: '32 tarefas abertas · 3 atrasadas · 1 sobrecarregada', urgencia: 'alta' as const },
      { titulo: 'Legalização', detalhe: '8 tarefas · 2 atrasadas · capacidade limitada', urgencia: 'media' as const },
    ],
  },
  {
    id: 'certificados', icon: KeyRound, titulo: 'Certificados Digitais Vencendo', headerCls: 'bg-amber-50 border-amber-200 text-amber-700',
    items: [
      { titulo: 'ME Souza — e-CNPJ', detalhe: 'Vence em 7 dias (08/06)', urgencia: 'alta' as const },
      { titulo: 'Comércio XYZ — e-CNPJ', detalhe: 'Vence em 15 dias (16/06)', urgencia: 'media' as const },
    ],
  },
  {
    id: 'docs_pendentes', icon: FileText, titulo: 'Documentos Pendentes', headerCls: 'bg-brand-mint border-brand-teal/30 text-brand-teal-dark',
    items: [
      { titulo: 'Padaria Dona Maria', detalhe: 'Contrato Social · Aguardando há 5 dias', urgencia: 'media' as const },
      { titulo: 'Transportes Rápido', detalhe: 'Extrato bancário maio · Aguardando há 3 dias', urgencia: 'info' as const },
    ],
  },
  {
    id: 'solicitacoes', icon: MessageSquare, titulo: 'Solicitações Paradas', headerCls: 'bg-orange-50 border-orange-200 text-orange-700',
    items: [
      { titulo: 'Serviços Tech Ltda', detalhe: 'Certidão PGFN · Parada há 4 dias sem retorno', urgencia: 'alta' as const },
    ],
  },
]

const sugestoes = [
  { icon: TrendingUp, texto: 'Realocar 2 tarefas fiscais de Ana Costa para reduzir sobrecarga', prioridade: 'alta' },
  { icon: Users, texto: 'Enviar lembrete automatizado para os 4 clientes inadimplentes', prioridade: 'alta' },
  { icon: Calendar, texto: 'Criar checklist de REINF para 14 clientes com prazo em 15/06', prioridade: 'media' },
  { icon: KeyRound, texto: 'Notificar ME Souza sobre renovação do certificado digital', prioridade: 'media' },
  { icon: FileCheck, texto: 'Contratar reforço para o departamento de Legalização', prioridade: 'baixa' },
]

const urgenciaCard: Record<string, string> = {
  critica: 'border-l-4 border-red-500 bg-red-50',
  alta:    'border-l-4 border-orange-400 bg-orange-50',
  media:   'border-l-4 border-amber-300 bg-amber-50',
  info:    'border-l-4 border-brand-teal/60 bg-brand-mint',
}

export function CentralInteligencia() {
  const totalAlertas = alertasCriticos.length +
    secoes.reduce((s, sec) => s + sec.items.filter(i => i.urgencia === 'critica' || i.urgencia === 'alta').length, 0)

  return (
    <div className="p-6 space-y-6 max-w-screen-xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-teal-dark rounded-xl flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Central de Inteligência</h1>
            <p className="text-sm text-slate-500 mt-0.5">Visão estratégica em tempo real — {totalAlertas} pontos de atenção</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <div className="w-2 h-2 bg-brand-green rounded-full animate-pulse" />
          Atualizado agora
        </div>
      </div>

      {/* Alertas críticos */}
      {alertasCriticos.length > 0 && (
        <div className="rounded-2xl p-5 text-white" style={{ background: 'linear-gradient(135deg, #1B7878 0%, #c0392b 100%)' }}>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5" />
            <h2 className="font-bold text-lg">Alertas Críticos — Ação Imediata</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {alertasCriticos.map((a, i) => (
              <div key={i} className="bg-white/10 rounded-xl p-3">
                <p className="font-semibold text-sm">{a.titulo}</p>
                <p className="text-white/70 text-xs mt-0.5">{a.detalhe}</p>
                {a.acao && (
                  <button className="mt-2 text-xs bg-white/20 hover:bg-white/30 px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1">
                    {a.acao} <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grid de seções */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {secoes.map(sec => (
          <div key={sec.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className={cn('flex items-center gap-2 px-4 py-3 border-b', sec.headerCls)}>
              <sec.icon className="w-4 h-4" />
              <h3 className="font-semibold text-sm">{sec.titulo}</h3>
              <span className="ml-auto text-xs font-bold bg-white/60 px-1.5 py-0.5 rounded-full">
                {sec.items.length}
              </span>
            </div>
            <div className="p-3 space-y-2">
              {sec.items.map((item, i) => (
                <div key={i} className={cn('p-3 rounded-xl', urgenciaCard[item.urgencia])}>
                  <p className="font-semibold text-sm text-slate-900">{item.titulo}</p>
                  <p className="text-xs text-slate-600 mt-0.5">{item.detalhe}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Sugestões IA */}
      <div className="rounded-2xl border border-brand-teal/30 p-5" style={{ background: 'linear-gradient(135deg, #C8EEE9 0%, #f0fdf8 100%)' }}>
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-brand-teal-dark" />
          <h2 className="font-bold text-slate-900">Sugestões de Prioridade da IA</h2>
        </div>
        <div className="space-y-2">
          {sugestoes.map((s, i) => {
            const numBg = s.prioridade === 'alta' ? 'bg-red-500' : s.prioridade === 'media' ? 'bg-amber-500' : 'bg-brand-teal'
            const border = s.prioridade === 'alta' ? 'border-red-200' : s.prioridade === 'media' ? 'border-amber-200' : 'border-brand-teal/20'
            return (
              <div key={i} className={cn('flex items-center gap-3 p-3 rounded-xl border bg-white', border)}>
                <div className={cn('w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0', numBg)}>
                  {i + 1}
                </div>
                <s.icon className="w-4 h-4 text-brand-teal-dark flex-shrink-0" />
                <p className="text-sm text-slate-700 flex-1">{s.texto}</p>
                <button className="text-xs text-brand-teal-dark hover:underline flex-shrink-0 flex items-center gap-0.5">
                  Executar <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
