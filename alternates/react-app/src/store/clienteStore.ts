import { create } from 'zustand'
import type { Cliente, ChecklistItem, Atendimento, Reuniao, DocumentoCliente, TarefaCliente, LancamentoCliente } from '../types'

export const DEFAULT_CHECKLIST_ITEMS = [
  'Receber RG',
  'Receber CPF',
  'Receber comprovante de endereço',
  'Cadastrar endereço',
  'Agendar reunião',
  'Confirmar reunião',
  'Registrar fatos iniciais',
  'Encaminhar para advogada',
]

export function makeDefaultChecklist(): ChecklistItem[] {
  return DEFAULT_CHECKLIST_ITEMS.map((label, i) => ({
    id: `ck${i}`,
    label,
    concluido: false,
  }))
}

function d(days: number) {
  const dt = new Date()
  dt.setDate(dt.getDate() + days)
  return dt
}

const mockClientes: Cliente[] = [
  {
    id: 'cl1',
    nome: 'Construtora Horizonte Ltda.',
    cpf: '12.345.678/0001-90',
    cpfCnpj: '12.345.678/0001-90',
    tipo: 'PJ',
    email: 'contato@horizonte.com.br',
    telefone: '(11) 3344-5500',
    whatsapp: '(11) 99999-1111',
    status: 'ativo',
    areaJuridica: 'Cível',
    origemCliente: 'indicacao',
    responsavelId: 'f1',
    processosIds: ['p1'],
    checklist: DEFAULT_CHECKLIST_ITEMS.map((label, i) => ({ id: `ck_cl1_${i}`, label, concluido: i < 6 })),
    atendimentos: [],
    reunioes: [],
    documentos: [],
    tarefas: [],
    lancamentos: [],
    cidade: 'São Paulo',
    estado: 'SP',
    createdAt: d(-90),
    updatedAt: d(-5),
  },
  {
    id: 'cl2',
    nome: 'Tech Solutions S.A.',
    cpf: '98.765.432/0001-10',
    cpfCnpj: '98.765.432/0001-10',
    tipo: 'PJ',
    email: 'juridico@techsolutions.com.br',
    telefone: '(11) 4455-6600',
    whatsapp: '(11) 98888-2222',
    status: 'em_atendimento',
    areaJuridica: 'Trabalhista',
    origemCliente: 'google',
    responsavelId: 'f3',
    processosIds: ['p2'],
    checklist: DEFAULT_CHECKLIST_ITEMS.map((label, i) => ({ id: `ck_cl2_${i}`, label, concluido: i < 4 })),
    atendimentos: [],
    reunioes: [],
    documentos: [],
    tarefas: [],
    lancamentos: [],
    cidade: 'São Paulo',
    estado: 'SP',
    createdAt: d(-60),
    updatedAt: d(-2),
  },
  {
    id: 'cl3',
    nome: 'Global Trade Importadora Ltda.',
    cpf: '55.123.456/0001-77',
    cpfCnpj: '55.123.456/0001-77',
    tipo: 'PJ',
    email: 'adm@globaltrade.com.br',
    telefone: '(11) 2233-4455',
    status: 'documentacao_pendente',
    areaJuridica: 'Tributário',
    origemCliente: 'linkedin',
    responsavelId: 'f1',
    processosIds: [],
    checklist: DEFAULT_CHECKLIST_ITEMS.map((label, i) => ({ id: `ck_cl3_${i}`, label, concluido: i < 2 })),
    atendimentos: [],
    reunioes: [],
    documentos: [],
    tarefas: [],
    lancamentos: [],
    createdAt: d(-30),
    updatedAt: d(-1),
  },
  {
    id: 'cl4',
    nome: 'Marina Fernandes da Costa',
    cpf: '123.456.789-00',
    cpfCnpj: '123.456.789-00',
    tipo: 'PF',
    email: 'marina.fcosta@gmail.com',
    telefone: '(11) 97777-3333',
    whatsapp: '(11) 97777-3333',
    status: 'reuniao_agendada',
    areaJuridica: 'Família',
    origemCliente: 'instagram',
    responsavelId: 'f2',
    processosIds: [],
    checklist: DEFAULT_CHECKLIST_ITEMS.map((label, i) => ({ id: `ck_cl4_${i}`, label, concluido: i < 3 })),
    atendimentos: [
      {
        id: 'at1',
        clienteId: 'cl4',
        data: d(-5),
        tipo: 'whatsapp',
        descricao: 'Primeiro contato via WhatsApp. Cliente informou sobre separação litigiosa e solicitou reunião.',
        responsavelId: 'f2',
        proximoContato: d(2),
      },
    ],
    reunioes: [
      {
        id: 'r1',
        clienteId: 'cl4',
        titulo: 'Reunião Inicial - Análise do Caso',
        data: d(2),
        duracao: 60,
        modalidade: 'presencial',
        local: 'Escritório — Sala de Reuniões 1',
        responsavelId: 'f2',
        status: 'agendada',
      },
    ],
    documentos: [],
    tarefas: [],
    lancamentos: [],
    createdAt: d(-7),
    updatedAt: d(-5),
  },
]

interface ClienteStore {
  clientes: Cliente[]
  addCliente: (c: Cliente) => void
  updateCliente: (id: string, data: Partial<Cliente>) => void
  addAtendimento: (clienteId: string, a: Atendimento) => void
  addReuniao: (clienteId: string, r: Reuniao) => void
  addDocumentoCliente: (clienteId: string, doc: DocumentoCliente) => void
  addTarefaCliente: (clienteId: string, t: TarefaCliente) => void
  updateTarefaCliente: (clienteId: string, tarefaId: string, data: Partial<TarefaCliente>) => void
  addLancamentoCliente: (clienteId: string, l: LancamentoCliente) => void
  updateLancamentoCliente: (clienteId: string, lancId: string, data: Partial<LancamentoCliente>) => void
  toggleChecklist: (clienteId: string, itemId: string, userId?: string) => void
  converterEmProcesso: (clienteId: string, processoId: string) => void
}

export const useClienteStore = create<ClienteStore>((set) => ({
  clientes: mockClientes,
  addCliente: (c) => set((s) => ({ clientes: [...s.clientes, c] })),
  updateCliente: (id, data) => set((s) => ({
    clientes: s.clientes.map((c) => c.id === id ? { ...c, ...data, updatedAt: new Date() } : c),
  })),
  addAtendimento: (clienteId, a) => set((s) => ({
    clientes: s.clientes.map((c) => c.id === clienteId ? { ...c, atendimentos: [a, ...c.atendimentos], updatedAt: new Date() } : c),
  })),
  addReuniao: (clienteId, r) => set((s) => ({
    clientes: s.clientes.map((c) => c.id === clienteId ? { ...c, reunioes: [r, ...c.reunioes], updatedAt: new Date() } : c),
  })),
  addDocumentoCliente: (clienteId, doc) => set((s) => ({
    clientes: s.clientes.map((c) => c.id === clienteId ? { ...c, documentos: [doc, ...c.documentos], updatedAt: new Date() } : c),
  })),
  addTarefaCliente: (clienteId, t) => set((s) => ({
    clientes: s.clientes.map((c) => c.id === clienteId ? { ...c, tarefas: [t, ...c.tarefas], updatedAt: new Date() } : c),
  })),
  updateTarefaCliente: (clienteId, tarefaId, data) => set((s) => ({
    clientes: s.clientes.map((c) => c.id === clienteId ? { ...c, tarefas: c.tarefas.map((t) => t.id === tarefaId ? { ...t, ...data } : t) } : c),
  })),
  addLancamentoCliente: (clienteId, l) => set((s) => ({
    clientes: s.clientes.map((c) => c.id === clienteId ? { ...c, lancamentos: [l, ...c.lancamentos], updatedAt: new Date() } : c),
  })),
  updateLancamentoCliente: (clienteId, lancId, data) => set((s) => ({
    clientes: s.clientes.map((c) => c.id === clienteId ? { ...c, lancamentos: c.lancamentos.map((l) => l.id === lancId ? { ...l, ...data } : l) } : c),
  })),
  toggleChecklist: (clienteId, itemId, userId) => set((s) => ({
    clientes: s.clientes.map((c) => c.id === clienteId ? {
      ...c,
      checklist: c.checklist.map((item) => item.id === itemId ? {
        ...item,
        concluido: !item.concluido,
        concluidoEm: !item.concluido ? new Date() : undefined,
        concluidoPor: !item.concluido ? userId : undefined,
      } : item),
      updatedAt: new Date(),
    } : c),
  })),
  converterEmProcesso: (clienteId, processoId) => set((s) => ({
    clientes: s.clientes.map((c) => c.id === clienteId ? {
      ...c,
      processosIds: [...c.processosIds, processoId],
      status: 'ativo' as const,
      updatedAt: new Date(),
    } : c),
  })),
}))
