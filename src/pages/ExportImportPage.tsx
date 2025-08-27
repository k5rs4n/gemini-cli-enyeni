import { useState, useRef } from 'react'
import JSZip from 'jszip'
import { useAppStore } from '../store/appStore'
import { generateSettingsJson, generateApplyPs1, generateEnvCmd } from '../utils/templates'

export default function ExportImportPage() {
  const { addLog } = useAppStore()
  const [isExporting, setIsExporting] = useState(false)
  const [importResult, setImportResult] = useState<any>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const exportToZip = async () => {
    setIsExporting(true)
    addLog('ZIP dosyası oluşturuluyor...')

    try {
      const zip = new JSZip()

      // Generate content
      const settingsJson = generateSettingsJson()
      const applyPs1 = generateApplyPs1()
      const envCmd = generateEnvCmd()

      // Add files to ZIP
      zip.file('settings.json', settingsJson)
      zip.file('apply.ps1', applyPs1)
      zip.file('.env.cmd', envCmd)

      // Generate and download ZIP
      const content = await zip.generateAsync({ type: 'blob' })
      const url = URL.createObjectURL(content)

      const a = document.createElement('a')
      a.href = url
      a.download = 'gemini-cli-config.zip'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)

      URL.revokeObjectURL(url)
      addLog('ZIP dosyası başarıyla indirildi')
    } catch (error) {
      addLog(`ZIP oluşturma hatası: ${error}`)
      console.error('Export error:', error)
    } finally {
      setIsExporting(false)
    }
  }

  const handleFileImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setImportResult(null)
    addLog(`ZIP dosyası yükleniyor: ${file.name}`)

    try {
      const zip = new JSZip()
      const zipContent = await zip.loadAsync(file)

      const results: any = {
        files: [],
        summary: {
          keys: 0,
          verifiedMCPs: 0,
          customMCPs: 0
        }
      }

      // Process each file in the ZIP
      for (const [path, zipEntry] of Object.entries(zipContent.files)) {
        if (!zipEntry.dir && (path.endsWith('.json') || path.endsWith('.ps1') || path.endsWith('.cmd'))) {
          const content = await zipEntry.async('text')
          results.files.push({
            name: path,
            size: content.length,
            content: content.substring(0, 200) + (content.length > 200 ? '...' : '')
          })

          // Try to parse settings.json for summary
          if (path === 'settings.json') {
            try {
              const settings = JSON.parse(content)

              // Count API keys (placeholder values with ${env:})
              const mcpServers = settings.mcpServers || {}
              results.summary.keys = Object.values(mcpServers).filter((server: any) =>
                server.headers?.['x-api-key']?.includes('${env:') ||
                server.env?.GITHUB_PERSONAL_ACCESS_TOKEN?.includes('${env:')
              ).length

              // Count verified MCPs (composio-* and github)
              results.summary.verifiedMCPs = Object.keys(mcpServers).filter(key =>
                key.startsWith('composio-') || key === 'github'
              ).length

              // Count custom MCPs
              results.summary.customMCPs = Object.keys(mcpServers).filter(key =>
                !key.startsWith('composio-') && key !== 'github'
              ).length

            } catch (e) {
              addLog('settings.json parse edilemedi')
            }
          }
        }
      }

      setImportResult(results)
      addLog(`ZIP dosyası başarıyla analiz edildi: ${results.files.length} dosya bulundu`)

    } catch (error) {
      addLog(`ZIP yükleme hatası: ${error}`)
      console.error('Import error:', error)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dışa Aktar / İçe Aktar</h1>
        <p className="text-gray-600">Ayarlarınızı ZIP olarak dışa aktarın veya varolan ZIP'i içe aktarın.</p>
      </div>

      {/* Export Section */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Dışa Aktar</h2>
        <p className="text-gray-600 mb-4">
          Mevcut ayarlarınızı içeren bir ZIP dosyası oluşturun. Bu dosya settings.json, apply.ps1 ve .env.cmd dosyalarını içerir.
        </p>
        <button
          onClick={exportToZip}
          disabled={isExporting}
          className="btn"
        >
          {isExporting ? 'ZIP Oluşturuluyor...' : 'ZIP İndir'}
        </button>
      </div>

      {/* Import Section */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">İçe Aktar</h2>
        <p className="text-gray-600 mb-4">
          Varolan bir ZIP dosyasını yükleyin ve içeriğini analiz edin.
        </p>

        <div className="space-y-4">
          <input
            ref={fileInputRef}
            type="file"
            accept=".zip"
            onChange={handleFileImport}
            className="hidden"
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            className="btn btn-secondary"
          >
            ZIP Dosyası Seç
          </button>

          {importResult && (
            <div className="mt-4 space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-green-900 mb-2">Analiz Sonucu</h3>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">API Anahtarları:</span>
                    <span className="ml-2 font-medium">{importResult.summary.keys}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Doğrulanmış MCP:</span>
                    <span className="ml-2 font-medium">{importResult.summary.verifiedMCPs}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Özel MCP:</span>
                    <span className="ml-2 font-medium">{importResult.summary.customMCPs}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-sm font-medium text-gray-900">Dosyalar:</h4>
                {importResult.files.map((file: any, index: number) => (
                  <div key={index} className="bg-gray-50 border border-gray-200 rounded p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h5 className="text-sm font-medium text-gray-900">{file.name}</h5>
                        <p className="text-xs text-gray-600">{file.size} karakter</p>
                      </div>
                    </div>
                    <pre className="mt-2 text-xs text-gray-700 bg-white p-2 rounded border overflow-x-auto">
                      {file.content}
                    </pre>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Info Section */}
      <div className="card bg-blue-50">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">ℹ</span>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium text-blue-900">ZIP Dosya Formatı</h3>
            <div className="mt-1 text-sm text-blue-800">
              <p>
                Oluşturulan ZIP dosyası aşağıdaki yapıyı içerir:
              </p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li><code className="bg-blue-100 px-1 rounded">settings.json</code> - Gemini CLI ayarları</li>
                <li><code className="bg-blue-100 px-1 rounded">apply.ps1</code> - PowerShell uygulaması scripti</li>
                <li><code className="bg-blue-100 px-1 rounded">.env.cmd</code> - Windows ortam değişkenleri scripti</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}