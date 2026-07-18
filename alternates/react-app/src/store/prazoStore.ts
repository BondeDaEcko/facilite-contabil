import { create } from 'zustand'
import type { Prazo } from '../types'

const d = (days: number) => { const dt = new Date(); dt.setDate(dt.getDate() + days); return dt }

const mockPrazos: Prazo[] = [
  { id: 'pz1', processoId: 'p1', descricao: 'Protocolar contestação', dataLimite: d(0), tipo: 'fatal', responsavelId: 'f1', status: 'pendente', criadoEm: d(-15) },
  { id: 'pz2', processoId: 'p2', descricao: 'Apresentar defesa com controles de ponto', dataLimite: d(1), tipo: 'fatal', responsavelId: 'f3', status: 'pendente', criadoEm: d(-30) },
  { id: 'pz3', processoId: 'p3', descricao: 'Petição de mérito do mandado de segurança', dataLimite: d(5), tipo: 'fatal', responsavelId: 'f1', status: 'pendente', criadoEm: d(-45) },
  { id: 'pz4', processoId: 'p4', descricao: 'Protocolar cumprimento de sentença', dataLimite: d(1), tipo: 'fatal', responsavelId: 'f3', status: 'pendente', criadoEm: d(-7) },
  { id: 'pz5', processoId: 'p5', descricao: 'Protocolar recurso ordinário', dataLimite: d(0), tipo: 'fatal', responsavelId: 'f1', status: 'pendente', criadoEm: d(-5) },
  { id: 'pz6', processoId: 'p1', descricao: 'Verificar regularidade processual', dataLimite: d(12), tipo: 'recomendado', responsavelId: 'f3', status: 'pendente', criadoEm: d(-15) },
  { id: 'pz7', processoId: 'p6', descricao: 'Envio de documentos ao arquivo', dataLimite: d(-38), tipo: 'interno', responsavelId: 'f4', status: 'cumprido', criadoEm: d(-40) },
]

interface PrazoStore {
  prazos: Prazo[]
  addPrazo: (p: Prazo) => void
  updatePrazo: (id: string, updates: Partial<Prazo>) => void
}

export const usePrazoStore = create<PrazoStore>((set) => ({
  prazos: mockPrazos,
  addPrazo: (p) => set((s) => ({ prazos: [...s.prazos, p] })),
  updatePrazo: (id, updates) =>
    set((s) => ({ prazos: s.prazos.map((p) => (p.id === id ? { ...p, ...updates } : p)) })),
}))
