import { create } from 'zustand'
import type { Processo, Tarefa, Comentario, EventoHistorico, StatusProcesso, MovimentacaoProcessual } from '../types'
import { mockProcessos } from '../data/mockData'

interface ProcessoStore {
  processos: Processo[]
  setProcessos: (processos: Processo[]) => void
  addProcesso: (processo: Processo) => void
  updateProcesso: (id: string, updates: Partial<Processo>) => void
  moveProcesso: (id: string, newStatus: StatusProcesso) => void
  updateTarefa: (processoId: string, tarefaId: string, updates: Partial<Tarefa>) => void
  addTarefa: (processoId: string, tarefa: Tarefa) => void
  addComentario: (processoId: string, tarefaId: string, comentario: Comentario) => void
  addEvento: (processoId: string, evento: EventoHistorico) => void
  addMovimentacao: (processoId: string, mov: MovimentacaoProcessual) => void
  updateObservacoes: (processoId: string, obs: string) => void
}

export const useProcessoStore = create<ProcessoStore>((set) => ({
  processos: mockProcessos,

  setProcessos: (processos) => set({ processos }),

  addProcesso: (processo) =>
    set((state) => ({ processos: [...state.processos, processo] })),

  updateProcesso: (id, updates) =>
    set((state) => ({
      processos: state.processos.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: new Date() } : p
      ),
    })),

  moveProcesso: (id, newStatus) =>
    set((state) => ({
      processos: state.processos.map((p) =>
        p.id === id ? { ...p, status: newStatus, updatedAt: new Date() } : p
      ),
    })),

  updateTarefa: (processoId, tarefaId, updates) =>
    set((state) => ({
      processos: state.processos.map((p) =>
        p.id === processoId
          ? { ...p, tarefas: p.tarefas.map((t) => t.id === tarefaId ? { ...t, ...updates, updatedAt: new Date() } : t), updatedAt: new Date() }
          : p
      ),
    })),

  addTarefa: (processoId, tarefa) =>
    set((state) => ({
      processos: state.processos.map((p) =>
        p.id === processoId ? { ...p, tarefas: [...p.tarefas, tarefa], updatedAt: new Date() } : p
      ),
    })),

  addComentario: (processoId, tarefaId, comentario) =>
    set((state) => ({
      processos: state.processos.map((p) =>
        p.id === processoId
          ? { ...p, tarefas: p.tarefas.map((t) => t.id === tarefaId ? { ...t, comentarios: [...t.comentarios, comentario], updatedAt: new Date() } : t) }
          : p
      ),
    })),

  addEvento: (processoId, evento) =>
    set((state) => ({
      processos: state.processos.map((p) =>
        p.id === processoId ? { ...p, eventos: [evento, ...p.eventos], updatedAt: new Date() } : p
      ),
    })),

  addMovimentacao: (processoId, mov) =>
    set((state) => ({
      processos: state.processos.map((p) =>
        p.id === processoId ? { ...p, movimentacoes: [mov, ...(p.movimentacoes || [])], updatedAt: new Date() } : p
      ),
    })),

  updateObservacoes: (processoId, obs) =>
    set((state) => ({
      processos: state.processos.map((p) =>
        p.id === processoId ? { ...p, observacoesEstrategicas: obs, updatedAt: new Date() } : p
      ),
    })),
}))
