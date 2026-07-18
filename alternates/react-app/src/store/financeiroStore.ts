import { create } from 'zustand'
import type { LancamentoFinanceiro } from '../types'

const d = (days: number) => { const dt = new Date(); dt.setDate(dt.getDate() + days); return dt }

const mockLancamentos: LancamentoFinanceiro[] = [
  { id: 'fin1', processoId: 'p1', tipo: 'honorario', descricao: 'Honorários iniciais — Indenização Horizonte', valor: 12000, vencimento: d(15), status: 'pendente', criadoEm: d(-15) },
  { id: 'fin2', processoId: 'p2', tipo: 'honorario', descricao: 'Honorários — Defesa Trabalhista Tech Solutions', valor: 8500, vencimento: d(-5), status: 'vencido', criadoEm: d(-60) },
  { id: 'fin3', processoId: 'p3', tipo: 'honorario', descricao: 'Honorários MS Tributário — Global Trade', valor: 25000, vencimento: d(-30), status: 'pago', criadoEm: d(-50) },
  { id: 'fin4', processoId: 'p6', tipo: 'honorario', descricao: 'Honorários finais — Dissolução ABC', valor: 35000, vencimento: d(-45), status: 'pago', criadoEm: d(-400) },
  { id: 'fin5', processoId: 'p4', tipo: 'despesa', descricao: 'Custas judiciais — Cumprimento de sentença', valor: 850, vencimento: d(5), status: 'pendente', criadoEm: d(-7) },
  { id: 'fin6', tipo: 'despesa', descricao: 'Mensalidade sistema de consulta processual', valor: 490, vencimento: d(3), status: 'pendente', criadoEm: d(-30) },
]

interface FinanceiroStore {
  lancamentos: LancamentoFinanceiro[]
  addLancamento: (l: LancamentoFinanceiro) => void
  updateLancamento: (id: string, updates: Partial<LancamentoFinanceiro>) => void
}

export const useFinanceiroStore = create<FinanceiroStore>((set) => ({
  lancamentos: mockLancamentos,
  addLancamento: (l) => set((s) => ({ lancamentos: [...s.lancamentos, l] })),
  updateLancamento: (id, updates) =>
    set((s) => ({ lancamentos: s.lancamentos.map((l) => (l.id === id ? { ...l, ...updates } : l)) })),
}))
