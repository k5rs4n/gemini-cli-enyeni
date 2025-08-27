import { useState } from 'react'
import { useAppStore } from '../store/appStore'
import type { CustomMCP } from '../store/appStore'
import { PlusIcon, PencilIcon, TrashIcon } from '@heroicons/react/24/outline'

export default function CustomMCPPage() {
  const { custom, addCustomMCP, updateCustomMCP, removeCustomMCP, addLog } = useAppStore()
  const [isAdding, setIsAdding] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [formData, setFormData] = useState<CustomMCP>({
    name: '',
    type: 'http',
    url: '',
    sse: true,
    headers: {},
    command: '',
    args: [],
    env: {}
  })

  const resetForm = () => {
    setFormData({
      name: '',
      type: 'http',
      url: '',
      sse: true,
      headers: {},
      command: '',
      args: [],
      env: {}
    })
    setIsAdding(false)
    setEditingIndex(null)
  }

  const handleAdd = () => {
    if (!formData.name.trim()) return

    addCustomMCP(formData)
    addLog(`Özel MCP eklendi: ${formData.name}`)
    resetForm()
  }

  const handleEdit = (index: number) => {
    setFormData(custom[index])
    setEditingIndex(index)
    setIsAdding(false)
  }

  const handleUpdate = () => {
    if (editingIndex === null || !formData.name.trim()) return

    updateCustomMCP(editingIndex, formData)
    addLog(`Özel MCP güncellendi: ${formData.name}`)
    resetForm()
  }

  const handleDelete = (index: number) => {
    const mcpName = custom[index].name
    removeCustomMCP(index)
    addLog(`Özel MCP silindi: ${mcpName}`)
  }

  const handleHeaderChange = (key: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      headers: { ...prev.headers, [key]: value }
    }))
  }

  const handleEnvChange = (key: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      env: { ...prev.env, [key]: value }
    }))
  }

  const addHeader = () => {
    setFormData(prev => ({
      ...prev,
      headers: { ...prev.headers, '': '' }
    }))
  }

  const addEnv = () => {
    setFormData(prev => ({
      ...prev,
      env: { ...prev.env, '': '' }
    }))
  }

  const removeHeader = (key: string) => {
    setFormData(prev => {
      const newHeaders = { ...prev.headers }
      delete newHeaders[key]
      return { ...prev, headers: newHeaders }
    })
  }

  const removeEnv = (key: string) => {
    setFormData(prev => {
      const newEnv = { ...prev.env }
      delete newEnv[key]
      return { ...prev, env: newEnv }
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Özel MCP Sunucuları</h1>
          <p className="text-gray-600">Kendi MCP sunucularınızı ekleyin ve yönetin.</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="btn"
        >
          <PlusIcon className="icon-standard mr-2" />
          Yeni MCP Ekle
        </button>
      </div>

      {/* Add/Edit Form */}
      {(isAdding || editingIndex !== null) && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            {isAdding ? 'Yeni MCP Ekle' : 'MCP Düzenle'}
          </h2>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Ad *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="MCP adı"
                  className="input"
                  aria-label="MCP Adı"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tip
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as 'http' | 'stdio' }))}
                  className="input"
                  aria-label="MCP Tipi"
                >
                  <option value="http">HTTP</option>
                  <option value="stdio">Stdio</option>
                </select>
              </div>
            </div>

            {formData.type === 'http' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      URL
                    </label>
                    <input
                      type="url"
                      value={formData.url}
                      onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
                      placeholder="http://localhost:3000"
                      className="input"
                      aria-label="MCP URL"
                    />
                  </div>

                  <div className="flex items-center">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.sse}
                        onChange={(e) => setFormData(prev => ({ ...prev, sse: e.target.checked }))}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">SSE Aktif</span>
                    </label>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Headers
                    </label>
                    <button
                      onClick={addHeader}
                      className="text-sm text-blue-600 hover:text-blue-500"
                    >
                      + Ekle
                    </button>
                  </div>
                  <div className="space-y-2">
                    {Object.entries(formData.headers || {}).map(([key, value]) => (
                      <div key={key} className="flex gap-2">
                        <input
                          type="text"
                          value={key}
                          onChange={(e) => {
                            const newKey = e.target.value
                            const currentValue = formData.headers?.[key] || ''
                            removeHeader(key)
                            handleHeaderChange(newKey, currentValue)
                          }}
                          placeholder="Header adı"
                          className="input flex-1"
                        />
                        <input
                          type="text"
                          value={value}
                          onChange={(e) => handleHeaderChange(key, e.target.value)}
                          placeholder="Header değeri"
                          className="input flex-1"
                        />
                        <button
                          onClick={() => removeHeader(key)}
                          className="text-red-600 hover:text-red-500 p-2"
                          aria-label={`Header sil: ${key}`}
                        >
                          <TrashIcon className="icon-standard" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {formData.type === 'stdio' && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Command
                  </label>
                  <input
                    type="text"
                    value={formData.command}
                    onChange={(e) => setFormData(prev => ({ ...prev, command: e.target.value }))}
                    placeholder="/path/to/mcp-server"
                    className="input"
                    aria-label="MCP Command"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Args (virgülle ayrılmış)
                  </label>
                  <input
                    type="text"
                    value={formData.args?.join(', ')}
                    onChange={(e) => setFormData(prev => ({ ...prev, args: e.target.value.split(', ').filter(arg => arg.trim()) }))}
                    placeholder="stdio, --port, 3000"
                    className="input"
                    aria-label="MCP Arguments"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Environment Variables
                    </label>
                    <button
                      onClick={addEnv}
                      className="text-sm text-blue-600 hover:text-blue-500"
                    >
                      + Ekle
                    </button>
                  </div>
                  <div className="space-y-2">
                    {Object.entries(formData.env || {}).map(([key, value]) => (
                      <div key={key} className="flex gap-2">
                        <input
                          type="text"
                          value={key}
                          onChange={(e) => {
                            const newKey = e.target.value
                            const currentValue = formData.env?.[key] || ''
                            removeEnv(key)
                            handleEnvChange(newKey, currentValue)
                          }}
                          placeholder="ENV_VAR_NAME"
                          className="input flex-1"
                        />
                        <input
                          type="text"
                          value={value}
                          onChange={(e) => handleEnvChange(key, e.target.value)}
                          placeholder="value"
                          className="input flex-1"
                        />
                        <button
                          onClick={() => removeEnv(key)}
                          className="text-red-600 hover:text-red-500 p-2"
                          aria-label={`Environment variable sil: ${key}`}
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={isAdding ? handleAdd : handleUpdate}
                disabled={!formData.name.trim()}
                className="btn"
              >
                {isAdding ? 'Ekle' : 'Güncelle'}
              </button>
              <button
                onClick={resetForm}
                className="btn btn-secondary"
              >
                İptal
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MCP List */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Eklenen MCP'ler</h2>

        {custom.length === 0 ? (
          <div className="card text-center py-8">
            <p className="text-gray-500">Henüz özel MCP eklenmemiş.</p>
          </div>
        ) : (
          custom.map((mcp, index) => (
            <div key={index} className="card">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{mcp.name}</h3>
                  <p className="text-sm text-gray-600 capitalize">{mcp.type} • {mcp.type === 'http' ? mcp.url : mcp.command}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(index)}
                    className="text-blue-600 hover:text-blue-500 p-1"
                    title="Düzenle"
                  >
                    <PencilIcon className="icon-standard" />
                  </button>
                  <button
                    onClick={() => handleDelete(index)}
                    className="text-red-600 hover:text-red-500 p-1"
                    title="Sil"
                  >
                    <TrashIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}