import { useState } from 'react'
import { X } from 'lucide-react'
import { useProcessoStore } from '../../store/processoStore'
import { useEquipeStore } from '../../store/equipeStore'
import type { Processo } from '../../types'

interface NovoProcessoModalProps {
  open: boolean
  onClose: () => void
}

export function NovoProcessoModal({ open, onClose }: NovoProcessoModalProps) {
  const { addProcesso } = useProcessoStore()
  const { funcionarios } = useEquipeStore()

  const [form, setForm] = useState({
    numeroCNJ: '',
    titulo: '',
    cliente: '',
    tipoAcao: '',
    tribunal: 'TJSP' as const,
    vara: '',
    juiz: '',
    parteAdversa: '',
    advogadoAdverso: '',
    valorCausa: '',
    responsavelId: 'f1',
    prioridade: 'media' as const,
  })

  if (!open) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const now = new Date()
    const novo: Processo = {
      id: `p${Date.now()}`,
      numeroCNJ: form.numeroCNJ,
      titulo: form.titulo,
      cliente: form.cliente,
      tipoAcao: form.tipoAcao,
      tribunal: form.tribunal,
      vara: form.vara,
      juiz: form.juiz,
      parteAdversa: form.parteAdversa,
      advogadoAdverso: form.advogadoAdverso,
      valorCausa: parseFloat(form.valorCausa) || 0,
      dataDistribuicao: now,
      faseAtual: 'Inicial',
      status: 'entrada',
      prioridade: form.prioridade,
      responsavelId: form.responsavelId,
      equipeIds: [form.responsavelId],
      tarefas: [],
      audiencias: [],
      documentos: [],
      eventos: [],
      movimentacoes: [],
      createdAt: now,
      updatedAt: now,
    }
    addProcesso(novo)
    onClose()
  }

  const set = (key: string, value: string) => setForm(f => ({ ...f, [key]: value }))

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Novo Processo</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Número CNJ *</label>
              <input
                required
                value={form.numeroCNJ}
                onChange={e => set('numeroCNJ', e.target.value)}
                placeholder="0000000-00.0000.0.00.0000"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Título da Ação *</label>
              <input
                required
                value={form.titulo}
                onChange={e => set('titulo', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cliente *</label>
              <input
                required
                value={form.cliente}
                onChange={e => set('cliente', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tipo de Ação</label>
              <input
                value={form.tipoAcao}
                onChange={e => set('tipoAcao', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tribunal</label>
              <select
                value={form.tribunal}
                onChange={e => set('tribunal', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {['TJSP', 'TRT', 'TRF', 'STJ', 'STF'].map(t => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Prioridade</label>
              <select
                value={form.prioridade}
                onChange={e => set('prioridade', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="alta">Alta</option>
                <option value="media">Média</option>
                <option value="baixa">Baixa</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Responsável</label>
              <select
                value={form.responsavelId}
                onChange={e => set('responsavelId', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {funcionarios.map(f => (
                  <option key={f.id} value={f.id}>{f.nome}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Vara</label>
              <input
                value={form.vara}
                onChange={e => set('vara', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Valor da Causa (R$)</label>
              <input
                type="number"
                value={form.valorCausa}
                onChange={e => set('valorCausa', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Parte Adversa</label>
              <input
                value={form.parteAdversa}
                onChange={e => set('parteAdversa', e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Criar Processo
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
