import { useState, useMemo } from 'react'
import CodePreview from '../components/CodePreview'
import { generateSettingsJson, generateApplyPs1, generateEnvCmd } from '../utils/templates'
import { useAppStore } from '../store/appStore'

export default function PreviewPage() {
  const [activeTab, setActiveTab] = useState<'settings' | 'ps1' | 'cmd'>('settings')

  // Generate content using templates
  const generatedContent = useMemo(() => ({
    settings: generateSettingsJson(),
    ps1: generateApplyPs1(),
    cmd: generateEnvCmd()
  }), [])

  const downloadFile = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const downloadAll = () => {
    downloadFile(generatedContent.settings, 'settings.json')
    downloadFile(generatedContent.ps1, 'apply.ps1')
    downloadFile(generatedContent.cmd, '.env.cmd')
  }

  const tabs = [
    { id: 'settings' as const, name: 'settings.json', language: 'json' as const },
    { id: 'ps1' as const, name: 'apply.ps1', language: 'powershell' as const },
    { id: 'cmd' as const, name: '.env.cmd', language: 'batch' as const }
  ]

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Önizleme</h1>
          <p className="text-gray-600">Oluşturulacak dosyaları önizleyin ve indirin.</p>
        </div>
        <button
          onClick={downloadAll}
          className="btn"
        >
          Tümünü İndir
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="space-y-4">
        {tabs.map((tab) => (
          activeTab === tab.id && (
            <div key={tab.id}>
              <CodePreview
                code={generatedContent[tab.id]}
                language={tab.language}
                title={`${tab.name} Önizleme`}
              />
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => downloadFile(generatedContent[tab.id], tab.name)}
                  className="btn btn-secondary"
                >
                  {tab.name} İndir
                </button>
              </div>
            </div>
          )
        ))}
      </div>

      {/* Instructions */}
      <div className="card bg-blue-50">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">ℹ</span>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-blue-900">Kullanım Talimatları</h3>
            <div className="mt-1 text-sm text-blue-800">
              <ul className="list-disc list-inside space-y-1">
                <li><strong>settings.json:</strong> Bu dosyayı <code className="bg-blue-100 px-1 rounded">.gemini</code> klasörüne kopyalayın</li>
                <li><strong>apply.ps1:</strong> PowerShell scriptini çalıştırarak tüm ayarları uygulayın</li>
                <li><strong>.env.cmd:</strong> Çift tıklayarak Windows ortam değişkenlerini ayarlayın</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}