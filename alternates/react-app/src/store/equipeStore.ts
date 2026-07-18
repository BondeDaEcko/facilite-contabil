import { create } from 'zustand'
import type { Funcionario } from '../types'
import { mockFuncionarios } from '../data/mockData'

interface EquipeStore {
  funcionarios: Funcionario[]
  currentUserId: string
  setCurrentUser: (id: string) => void
  getFuncionario: (id: string) => Funcionario | undefined
}

export const useEquipeStore = create<EquipeStore>((set, get) => ({
  funcionarios: mockFuncionarios,
  currentUserId: 'f1',
  setCurrentUser: (id) => set({ currentUserId: id }),
  getFuncionario: (id) => get().funcionarios.find((f) => f.id === id),
}))
