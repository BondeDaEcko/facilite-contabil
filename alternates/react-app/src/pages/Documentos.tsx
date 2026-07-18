import { useState, useRef } from 'react'
import { useProcessoStore } from '../store/processoStore'
import { useEquipeStore } from '../store/equipeStore'
import { formatDate, formatFileSize } from '../utils/dateUtils'
import { Upload, Search, Download, Eye, Link2 } from 'lucide-react'
import { cn } from '../lib/utils'
import type { Documento } from '../types'

export function Documentos() {
  const { processos } = useProcessoStore()
  const { funcionarios } = useEquipeStore()
  const fileRef = useRef<HTMLInputElement>(null)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [filterProcesso, setFilterProcesso] = useState('')


  const allDocs: (Documento & { processo: typeof processos[0] })[] = processos.flatMap(p =>
    p.documentos.map(d => ({ ...d, processo: p }))
  )

  const filtered = allDocs.filter(d => {
    if (search && !d.nome.toLowerCase().includes(search.toLowerCase())) return false
    if (filterStatus && d.status !== filterStatus) return false
    if (filterProcesso && d.processoId !== filterProcesso) return false
    return true
  })

  const statusConfig = {
    juntado: 'bg-green-100 text-green-700',
    rascunho: 'bg-yellow-100 text-yellow-700',
    interno: 'bg-slate-100 text-slate-600',
  }

  const getFileIcon = (tipo: string) => {
    if (tipo.includes('pdf')) return '📄'
    if (tipo.includes('doc')) return '📝'
    if (tipo.includes('xls')) return '📊'
    if (tipo.includes('image')) return '🖼'
    return '📁'
  }

  return (
    <div className="p-4 md:p-6 bg-slate-50 min-h-full">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Documentos</h1>
          <p className="text-slate-500 text-sm">{filtered.length} documentos</p>
        </div>
        <button onClick={() => fileRef.current?.click()} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 shadow-sm">
          <Upload className="w-4 h-4" /> Upload
        </button>
        <input ref={fileRef} type="file" multiple className="hidden" />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar documentos..." className="w-full bg-white border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="">Todos os status</option>
          <option value="juntado">Juntado</option>
          <option value="rascunho">Rascunho</option>
          <option value="interno">Interno</option>
        </select>
        <select value={filterProcesso} onChange={e => setFilterProcesso(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="">Todos os processos</option>
          {processos.map(p => <option key={p.id} value={p.id}>{p.titulo.substring(0, 40)}</option>)}
        </select>
      </div>

      {/* Upload zone */}
      <div
        className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center mb-6 hover:border-blue-400 hover:bg-blue-50/50 transition-colors cursor-pointer"
        onClick={() => fileRef.current?.click()}
        onDragOver={e => e.preventDefault()}
        onDrop={e => { e.preventDefault() }}
      >
        <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
        <p className="text-sm font-medium text-slate-600">Arraste arquivos aqui ou <span className="text-blue-600">clique para selecionar</span></p>
        <p className="text-xs text-slate-400 mt-1">PDF, DOCX, XLSX, JPG, PNG — até 50MB por arquivo</p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="text-left px-4 py-3 font-semibold text-slate-700">Documento</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700 hidden md:table-cell">Processo</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700 hidden lg:table-cell">Data</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700 hidden xl:table-cell">Tamanho</th>
              <th className="text-left px-4 py-3 font-semibold text-slate-700">Status</th>
              <th className="text-right px-4 py-3 font-semibold text-slate-700">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 && (
              <tr><td colSpan={6} className="text-center py-12 text-slate-400">Nenhum documento encontrado.</td></tr>
            )}
            {filtered.map(doc => {
              const uploader = funcionarios.find(f => f.id === doc.uploadedBy)
              return (
                <tr key={doc.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{getFileIcon(doc.tipo)}</span>
                      <div>
                        <p className="font-medium text-slate-900 truncate max-w-48">{doc.nome}</p>
                        {uploader && <p className="text-xs text-slate-400">{uploader.nome.split(' ')[0]}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 hidden md:table-cell">
                    <p className="text-slate-600 text-xs truncate max-w-40">{doc.processo.titulo}</p>
                  </td>
                  <td className="px-4 py-3.5 hidden lg:table-cell">
                    <p className="text-slate-500 text-xs">{formatDate(doc.createdAt)}</p>
                  </td>
                  <td className="px-4 py-3.5 hidden xl:table-cell">
                    <p className="text-slate-500 text-xs">{formatFileSize(doc.tamanho)}</p>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={cn('text-xs px-2.5 py-1 rounded-full font-medium', statusConfig[doc.status])}>
                      {doc.status.charAt(0).toUpperCase() + doc.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center justify-end gap-1">
                      <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-blue-600 transition-colors" title="Visualizar">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-green-600 transition-colors" title="Baixar">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-purple-600 transition-colors" title="Vincular">
                        <Link2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
