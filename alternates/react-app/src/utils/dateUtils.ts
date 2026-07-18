import { differenceInDays, isToday, isTomorrow, format, isValid } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export function getPrazoBadge(date: Date | undefined): { label: string; color: string } | null {
  if (!date || !isValid(date)) return null
  const diff = differenceInDays(date, new Date())

  if (diff < 0) return { label: 'Atrasado', color: 'bg-red-900 text-white' }
  if (isToday(date)) return { label: 'Hoje', color: 'bg-orange-500 text-white' }
  if (isTomorrow(date)) return { label: 'Amanhã', color: 'bg-red-500 text-white' }
  if (diff <= 7) return { label: `${diff} dias`, color: 'bg-yellow-500 text-white' }
  return { label: `${diff} dias`, color: 'bg-green-500 text-white' }
}

export function formatDate(date: Date | undefined, fmt = 'dd/MM/yyyy'): string {
  if (!date || !isValid(date)) return '-'
  return format(date, fmt, { locale: ptBR })
}

export function formatDateTime(date: Date | undefined): string {
  if (!date || !isValid(date)) return '-'
  return format(date, "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}
