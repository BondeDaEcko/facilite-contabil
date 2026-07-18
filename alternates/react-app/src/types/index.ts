export interface Funcionario {
  id: string
  nome: string
  iniciais: string
  cargo: string
  oab?: string
  cor: 'azul' | 'verde' | 'roxo' | 'coral'
  email: string
}

export interface Comentario {
  id: string
  tarefaId: string
  autorId: string
  texto: string
  imagens: string[]
  createdAt: Date
}

export interface Tarefa {
  id: string
  processoId: string
  titulo: string
  descricao?: string
  responsavelId: string
  prazo?: Date
  prioridade: 'alta' | 'media' | 'baixa'
  status: 'pendente' | 'em_andamento' | 'concluida' | 'cancelada'
  comentarios: Comentario[]
  createdAt: Date
  updatedAt: Date
}

export interface EventoHistorico {
  id: string
  processoId: string
  tipo: 'protocolo' | 'audiencia' | 'decisao' | 'contato_cliente' | 'prazo_cumprido' | 'documento' | 'andamento' | 'outro'
  titulo: string
  descricao: string
  responsavelId: string
  imagens: string[]
  createdAt: Date
}

export interface MovimentacaoProcessual {
  id: string
  processoId: string
  tipo: 'despacho' | 'decisao' | 'sentenca' | 'acordao' | 'peticao' | 'audiencia' | 'outro'
  data: Date
  descricao: string
  responsavelId: string
  origem: 'manual' | 'print' | 'documento' | 'integracao'
  anexos: string[]
  gerouPrazo: boolean
  prazoId?: string
  criadaTarefa: boolean
  tarefaId?: string
}

export interface Audiencia {
  id: string
  processoId: string
  tipo: string
  dataHora: Date
  local: string
  modalidade: 'presencial' | 'videoconferencia'
  linkVideo?: string
  responsavelId: string
}

export interface Documento {
  id: string
  processoId: string
  nome: string
  tipo: string
  tamanho: number
  categoria?: string
  status: 'juntado' | 'rascunho' | 'interno'
  url: string
  uploadedBy: string
  createdAt: Date
}

export interface Processo {
  id: string
  numeroCNJ: string
  titulo: string
  cliente: string
  clienteId?: string
  tipoAcao: string
  areaJuridica?: string
  tribunal: 'TJSP' | 'TRT' | 'TRF' | 'STJ' | 'STF'
  vara: string
  juiz: string
  parteAdversa: string
  advogadoAdverso: string
  valorCausa: number
  honorariosPrevisto?: number
  dataDistribuicao: Date
  faseAtual: string
  status: 'entrada' | 'andamento' | 'prazo_critico' | 'concluido'
  prioridade: 'alta' | 'media' | 'baixa'
  prazoFatal?: Date
  segredoJustica?: boolean
  responsavelId: string
  equipeIds: string[]
  tarefas: Tarefa[]
  audiencias: Audiencia[]
  documentos: Documento[]
  eventos: EventoHistorico[]
  movimentacoes?: MovimentacaoProcessual[]
  observacoesEstrategicas?: string
  confidencial?: boolean
  createdAt: Date
  updatedAt: Date
}

export interface ChecklistItem {
  id: string
  label: string
  concluido: boolean
  concluidoEm?: Date
  concluidoPor?: string
}

export interface Atendimento {
  id: string
  clienteId: string
  data: Date
  tipo: 'ligacao' | 'whatsapp' | 'email' | 'presencial' | 'videoconferencia'
  descricao: string
  responsavelId: string
  proximoContato?: Date
}

export interface Reuniao {
  id: string
  clienteId: string
  titulo: string
  data: Date
  duracao?: number
  local?: string
  modalidade: 'presencial' | 'videoconferencia'
  linkVideo?: string
  responsavelId: string
  status: 'agendada' | 'realizada' | 'cancelada'
  notas?: string
}

export interface DocumentoCliente {
  id: string
  clienteId: string
  nome: string
  tipo: string
  tamanho: number
  status: 'pendente' | 'recebido' | 'analisado'
  url?: string
  uploadedBy: string
  createdAt: Date
}

export interface TarefaCliente {
  id: string
  clienteId: string
  titulo: string
  descricao?: string
  responsavelId: string
  prazo?: Date
  prioridade: 'alta' | 'media' | 'baixa'
  status: 'pendente' | 'em_andamento' | 'concluida' | 'cancelada'
  createdAt: Date
}

export interface LancamentoCliente {
  id: string
  clienteId: string
  tipo: 'honorario' | 'despesa' | 'reembolso'
  descricao: string
  valor: number
  vencimento: Date
  status: 'pendente' | 'pago' | 'vencido'
  criadoEm: Date
}

export interface Cliente {
  id: string
  // Dados pessoais
  nome: string
  cpf: string
  rg?: string
  dataNascimento?: Date
  estadoCivil?: 'solteiro' | 'casado' | 'divorciado' | 'viuvo' | 'uniao_estavel' | 'outro'
  profissao?: string
  // Contato
  telefone: string
  whatsapp?: string
  email: string
  // Endereço
  cep?: string
  rua?: string
  numero?: string
  complemento?: string
  bairro?: string
  cidade?: string
  estado?: string
  // Classificação
  tipo: 'PF' | 'PJ'
  cpfCnpj: string
  areaJuridica?: string
  origemCliente?: 'indicacao' | 'google' | 'instagram' | 'linkedin' | 'site' | 'parceiro' | 'outro'
  status: 'novo_contato' | 'aguardando_assistente' | 'reuniao_agendada' | 'documentacao_pendente' | 'em_atendimento' | 'proposta_enviada' | 'contrato_assinado' | 'ativo' | 'inativo'
  responsavelId?: string
  processosIds: string[]
  checklist: ChecklistItem[]
  atendimentos: Atendimento[]
  reunioes: Reuniao[]
  documentos: DocumentoCliente[]
  tarefas: TarefaCliente[]
  lancamentos: LancamentoCliente[]
  observacoes?: string
  createdAt: Date
  updatedAt: Date
}

export interface Prazo {
  id: string
  processoId: string
  descricao: string
  dataLimite: Date
  tipo: 'fatal' | 'recomendado' | 'interno'
  responsavelId: string
  status: 'pendente' | 'cumprido' | 'perdido'
  criadoEm: Date
}

export interface LancamentoFinanceiro {
  id: string
  processoId?: string
  tipo: 'honorario' | 'despesa' | 'reembolso'
  descricao: string
  valor: number
  vencimento: Date
  status: 'pendente' | 'pago' | 'vencido'
  criadoEm: Date
}

export type TribunalType = 'TJSP' | 'TRT' | 'TRF' | 'STJ' | 'STF'
export type StatusProcesso = 'entrada' | 'andamento' | 'prazo_critico' | 'concluido'
export type PrioridadeType = 'alta' | 'media' | 'baixa'
export type StatusTarefa = 'pendente' | 'em_andamento' | 'concluida' | 'cancelada'
