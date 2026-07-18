import type { Tarefa, Funcionario } from '../types'

export function calcProgress(tarefas: Tarefa[]): number {
  if (!tarefas.length) return 0
  const done = tarefas.filter(t => t.status === 'concluida').length
  return Math.round((done / tarefas.length) * 100)
}

export interface CargaInfo {
  label: 'Leve' | 'Normal' | 'Alta' | 'Crítico'
  color: string
  percent: number
}

export function calcCarga(openTasks: number): CargaInfo {
  if (openTasks <= 5) return { label: 'Leve', color: 'bg-green-500', percent: Math.min(openTasks / 5 * 40, 40) }
  if (openTasks <= 8) return { label: 'Normal', color: 'bg-blue-500', percent: 40 + ((openTasks - 5) / 3) * 25 }
  if (openTasks <= 11) return { label: 'Alta', color: 'bg-yellow-500', percent: 65 + ((openTasks - 8) / 3) * 25 }
  return { label: 'Crítico', color: 'bg-red-500', percent: 100 }
}

export function getTribunalColor(tribunal: string): string {
  const colors: Record<string, string> = {
    TJSP: 'bg-blue-500',
    TRT: 'bg-green-500',
    TRF: 'bg-purple-500',
    STJ: 'bg-orange-500',
    STF: 'bg-red-600',
  }
  return colors[tribunal] || 'bg-gray-500'
}

export function getTribunalTextColor(tribunal: string): string {
  const colors: Record<string, string> = {
    TJSP: 'text-blue-700 bg-blue-50 border-blue-200',
    TRT: 'text-green-700 bg-green-50 border-green-200',
    TRF: 'text-purple-700 bg-purple-50 border-purple-200',
    STJ: 'text-orange-700 bg-orange-50 border-orange-200',
    STF: 'text-red-700 bg-red-50 border-red-200',
  }
  return colors[tribunal] || 'text-gray-700 bg-gray-50 border-gray-200'
}

export function getFuncionarioBgColor(cor: Funcionario['cor']): string {
  const colors: Record<string, string> = {
    azul: 'bg-blue-500',
    verde: 'bg-green-500',
    roxo: 'bg-purple-500',
    coral: 'bg-rose-400',
  }
  return colors[cor] || 'bg-gray-500'
}

export function getPrioridadeColor(prioridade: string): string {
  const colors: Record<string, string> = {
    alta: 'bg-red-500',
    media: 'bg-yellow-500',
    baixa: 'bg-green-500',
  }
  return colors[prioridade] || 'bg-gray-500'
}

export function getPrioridadeLabel(prioridade: string): string {
  const labels: Record<string, string> = {
    alta: 'Alta',
    media: 'Média',
    baixa: 'Baixa',
  }
  return labels[prioridade] || prioridade
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    entrada: 'Entrada',
    andamento: 'Em Andamento',
    prazo_critico: 'Prazo Crítico',
    concluido: 'Concluído',
    pendente: 'Pendente',
    em_andamento: 'Em Andamento',
    concluida: 'Concluída',
    cancelada: 'Cancelada',
  }
  return labels[status] || status
}

export function getEventoTipoInfo(tipo: string): { label: string; color: string } {
  const map: Record<string, { label: string; color: string }> = {
    protocolo: { label: 'Protocolo', color: 'bg-blue-500' },
    audiencia: { label: 'Audiência', color: 'bg-green-500' },
    decisao: { label: 'Decisão', color: 'bg-purple-500' },
    contato_cliente: { label: 'Contato Cliente', color: 'bg-teal-500' },
    prazo_cumprido: { label: 'Prazo Cumprido', color: 'bg-orange-500' },
    documento: { label: 'Documento', color: 'bg-yellow-500' },
    andamento: { label: 'Andamento', color: 'bg-gray-500' },
    outro: { label: 'Outro', color: 'bg-gray-400' },
  }
  return map[tipo] || { label: tipo, color: 'bg-gray-400' }
}
