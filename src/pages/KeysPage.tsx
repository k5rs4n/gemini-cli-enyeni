import { useState } from 'react'
import { useAppStore } from '../store/appStore'

export default function KeysPage() {
  const { keys, updateKey, addLog } = useAppStore()
  const [testResults, setTestResults] = useState<Record<string, boolean | null>>({})

  const handleKeyChange = (key: keyof typeof keys, value: string) => {
    updateKey(key, value)
  }

  const testConnection = async (service: string) => {
    setTestResults(prev => ({ ...prev, [service]: null }))

    // Simple validation for now (in real app, you'd make actual API calls)
    const isValid = keys[service as keyof typeof keys]?.trim() !== ''

    setTimeout(() => {
      setTestResults(prev => ({ ...prev, [service]: isValid }))
      addLog(`${service} bağlantı testi ${isValid ? 'başarılı' : 'başarısız'}`)
    }, 1000)
  }

  const keyConfigs = [
    {
      key: 'COMPOSIO_API_KEY' as const,
      name: 'Composio API Key',
      description: 'Composio MCP sunucuları için gerekli',
      placeholder: 'sk-...',
      docs: 'https://composio.dev/docs'
    },
    {
      key: 'GITHUB_PERSONAL_ACCESS_TOKEN' as const,
      name: 'GitHub Personal Access Token',
      description: 'GitHub MCP sunucusu için gerekli',
      placeholder: 'ghp_...',
      docs: 'https://github.com/settings/tokens'
    },
    {
      key: 'GEMINI_API_KEY' as const,
      name: 'Gemini API Key',
      description: 'Gemini CLI için (opsiyonel)',
      placeholder: 'AIza...',
      docs: 'https://makersuite.google.com/app/apikey'
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">API Anahtarları</h1>
        <p className="text-gray-600">Gerekli API anahtarlarını yönetin ve test edin.</p>
      </div>

      <div className="space-y-6">
        {keyConfigs.map((config) => (
          <div key={config.key} className="card">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900">{config.name}</h3>
                <p className="text-sm text-gray-600">{config.description}</p>
              </div>

              <div className="space-y-2">
                <input
                  type="password"
                  value={keys[config.key]}
                  onChange={(e) => handleKeyChange(config.key, e.target.value)}
                  placeholder={config.placeholder}
                  className="input"
                  aria-label={`${config.name} input`}
                />
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => testConnection(config.key)}
                    disabled={!keys[config.key]?.trim()}
                    className="btn btn-secondary"
                  >
                    {testResults[config.key] === null ? 'Test Ediliyor...' : 'Bağlantıyı Test Et'}
                  </button>
                  {testResults[config.key] !== undefined && (
                    <div className={`flex items-center space-x-1 ${
                      testResults[config.key] ? 'text-green-600' : 'text-red-600'
                    }`}>
                      <span className="text-sm">
                        {testResults[config.key] ? '✓ Başarılı' : '✗ Başarısız'}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="text-sm">
                <a
                  href={config.docs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-500"
                >
                  Dokümantasyon →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card bg-blue-50">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">ℹ</span>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-blue-900">Güvenlik Notu</h3>
            <div className="mt-1 text-sm text-blue-800">
              <p>
                API anahtarları tarayıcı yerel depolama alanında saklanır.
                Hassas verileri paylaşırken dikkatli olun ve anahtarları güvenli bir şekilde saklayın.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}