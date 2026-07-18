import { useState, useRef, useCallback } from 'react'
import { ChevronDown, ChevronUp, Send, ImagePlus, X } from 'lucide-react'
import type { Tarefa } from '../../types'
import { useEquipeStore } from '../../store/equipeStore'
import { useProcessoStore } from '../../store/processoStore'
import { Avatar } from '../shared/Avatar'
import { PrazoBadge } from '../shared/PrazoBadge'
import { getPrioridadeColor, getPrioridadeLabel, getStatusLabel } from '../../utils/calcUtils'
import { formatDateTime } from '../../utils/dateUtils'
import { cn } from '../../lib/utils'

interface TarefaCardProps {
  tarefa: Tarefa
  processoId: string
}

export function TarefaCard({ tarefa, processoId }: TarefaCardProps) {
  const [expanded, setExpanded] = useState(false)
  const [newComment, setNewComment] = useState('')
  const [pendingImages, setPendingImages] = useState<string[]>([])
  const fileRef = useRef<HTMLInputElement>(null)
  const { funcionarios, currentUserId } = useEquipeStore()
  const { updateTarefa, addComentario } = useProcessoStore()

  const responsavel = funcionarios.find(f => f.id === tarefa.responsavelId)
  const isDone = tarefa.status === 'concluida'

  const handleImageFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = e => {
      const base64 = e.target?.result as string
      setPendingImages(prev => [...prev, base64])
    }
    reader.readAsDataURL(file)
  }

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    const items = e.clipboardData.items
    for (const item of items) {
      if (item.type.startsWith('image/')) {
        e.preventDefault()
        const file = item.getAsFile()
        if (file) handleImageFile(file)
      }
    }
  }, [])

  const handleSubmitComment = () => {
    if (!newComment.trim() && pendingImages.length === 0) return
    addComentario(processoId, tarefa.id, {
      id: `com${Date.now()}`,
      tarefaId: tarefa.id,
      autorId: currentUserId,
      texto: newComment.trim(),
      imagens: pendingImages,
      createdAt: new Date(),
    })
    setNewComment('')
    setPendingImages([])
  }

  return (
    <div className={cn(
      'bg-white border rounded-lg overflow-hidden transition-all',
      isDone ? 'border-gray-200 opacity-75' : 'border-gray-200 hover:border-gray-300'
    )}>
      {/* Header */}
      <div className="flex items-start gap-3 p-3">
        <input
          type="checkbox"
          checked={isDone}
          onChange={() => updateTarefa(processoId, tarefa.id, {
            status: isDone ? 'pendente' : 'concluida'
          })}
          className="w-4 h-4 rounded text-blue-600 cursor-pointer mt-0.5 flex-shrink-0"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className={cn('font-medium text-sm', isDone && 'line-through text-gray-400')}>
              {tarefa.titulo}
            </p>
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-gray-400 hover:text-gray-600 flex-shrink-0"
            >
              {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-1">
            {responsavel && <Avatar funcionario={responsavel} size="xs" showTooltip />}
            <span className="text-xs text-gray-500">{responsavel?.nome}</span>
            {tarefa.prazo && <PrazoBadge date={tarefa.prazo} />}
            <div className="flex items-center gap-1">
              <div className={cn('w-2 h-2 rounded-full', getPrioridadeColor(tarefa.prioridade))} />
              <span className="text-xs text-gray-500">{getPrioridadeLabel(tarefa.prioridade)}</span>
            </div>
            <span className="text-xs text-gray-400">{getStatusLabel(tarefa.status)}</span>
            {tarefa.comentarios.length > 0 && (
              <span className="text-xs text-blue-500">{tarefa.comentarios.length} comentário(s)</span>
            )}
          </div>
        </div>
      </div>

      {/* Expanded comments */}
      {expanded && (
        <div className="border-t border-gray-100 bg-gray-50">
          {tarefa.descricao && (
            <p className="text-sm text-gray-600 p-3 border-b border-gray-100 bg-white">{tarefa.descricao}</p>
          )}

          {/* Comment list */}
          <div className="p-3 space-y-3 max-h-80 overflow-y-auto">
            {tarefa.comentarios.length === 0 && (
              <p className="text-xs text-gray-400 text-center py-2">Nenhum comentário ainda.</p>
            )}
            {tarefa.comentarios.map(c => {
              const autor = funcionarios.find(f => f.id === c.autorId)
              return (
                <div key={c.id} className="flex gap-2">
                  {autor && <Avatar funcionario={autor} size="xs" className="mt-0.5 flex-shrink-0" />}
                  <div className="flex-1 bg-white rounded-lg p-2.5 border border-gray-200">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold text-gray-700">{autor?.nome}</span>
                      <span className="text-xs text-gray-400">{formatDateTime(c.createdAt)}</span>
                    </div>
                    {c.texto && <p className="text-sm text-gray-700">{c.texto}</p>}
                    {c.imagens.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {c.imagens.map((img, i) => (
                          <img
                            key={i}
                            src={img}
                            alt="anexo"
                            className="w-24 h-24 object-cover rounded border border-gray-200 cursor-pointer hover:opacity-90"
                            onClick={() => window.open(img, '_blank')}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>

          {/* New comment */}
          <div className="p-3 border-t border-gray-200 bg-white">
            {pendingImages.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                {pendingImages.map((img, i) => (
                  <div key={i} className="relative">
                    <img src={img} alt="preview" className="w-16 h-16 object-cover rounded border" />
                    <button
                      onClick={() => setPendingImages(prev => prev.filter((_, j) => j !== i))}
                      className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center"
                    >
                      <X className="w-2.5 h-2.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div
              className="flex gap-2 items-end"
              onPaste={handlePaste}
            >
              <textarea
                value={newComment}
                onChange={e => setNewComment(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSubmitComment() } }}
                placeholder="Escreva um comentário... (Ctrl+V para colar imagem)"
                rows={2}
                className="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
              <div className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                  title="Anexar imagem"
                >
                  <ImagePlus className="w-4 h-4" />
                </button>
                <button
                  onClick={handleSubmitComment}
                  className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={e => {
                const file = e.target.files?.[0]
                if (file) handleImageFile(file)
                e.target.value = ''
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
