import { useAppStore } from '../store/appStore'

export default function VerifiedMCPPage() {
  const { verified, updateVerifiedMCP, addLog } = useAppStore()

  const handleVerifiedMCPChange = (service: string, field: string, value: any) => {
    updateVerifiedMCP(service as keyof typeof verified, { [field]: value })
    addLog(`${service} MCP ${field} güncellendi`)
  }

  const composioServices = [
    {
      key: 'gmail',
      name: 'Gmail',
      description: 'Gmail hesabınızı MCP üzerinden yönetin',
      url: 'https://mcp.composio.dev/gmail',
      docs: 'https://composio.dev/docs/gmail'
    },
    {
      key: 'googlesheets',
      name: 'Google Sheets',
      description: 'Google Sheets belgelerini MCP üzerinden düzenleyin',
      url: 'https://mcp.composio.dev/googlesheets',
      docs: 'https://composio.dev/docs/google-sheets'
    },
    {
      key: 'slack',
      name: 'Slack',
      description: 'Slack mesajlarını ve kanallarını yönetin',
      url: 'https://mcp.composio.dev/slack',
      docs: 'https://composio.dev/docs/slack'
    },
    {
      key: 'notion',
      name: 'Notion',
      description: 'Notion sayfalarını ve veritabanlarını düzenleyin',
      url: 'https://mcp.composio.dev/notion',
      docs: 'https://composio.dev/docs/notion'
    },
    {
      key: 'linear',
      name: 'Linear',
      description: 'Linear proje yönetim araçlarını kontrol edin',
      url: 'https://mcp.composio.dev/linear',
      docs: 'https://composio.dev/docs/linear'
    },
    {
      key: 'apify',
      name: 'Apify',
      description: 'Apify aktörlerini ve görevlerini yönetin',
      url: 'https://mcp.composio.dev/apify',
      docs: 'https://composio.dev/docs/apify'
    },
    {
      key: 'supabase',
      name: 'Supabase',
      description: 'Supabase veritabanlarını ve API\'lerini kontrol edin',
      url: 'https://mcp.composio.dev/supabase',
      docs: 'https://composio.dev/docs/supabase'
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Doğrulanmış MCP Sunucuları</h1>
        <p className="text-gray-600">Composio ve GitHub MCP sunucularını yapılandırın.</p>
      </div>

      {/* Composio Services */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Composio Managed Services</h2>
        {composioServices.map((service) => (
          <div key={service.key} className="card">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-medium text-gray-900">{service.name}</h3>
                  <p className="text-sm text-gray-600">{service.description}</p>
                </div>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={verified[service.key as keyof typeof verified].enabled}
                    onChange={(e) => handleVerifiedMCPChange(service.key, 'enabled', e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Aktif</span>
                </label>
              </div>

              {verified[service.key as keyof typeof verified].enabled && (
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    MCP URL
                  </label>
                  <input
                    type="url"
                    value={verified[service.key as keyof typeof verified].url}
                    onChange={(e) => handleVerifiedMCPChange(service.key, 'url', e.target.value)}
                    placeholder={service.url}
                    className="input"
                    aria-label={`${service.name} URL`}
                  />
                  <p className="text-xs text-gray-500">
                    Varsayılan: {service.url}
                  </p>
                </div>
              )}

              <div className="text-sm">
                <a
                  href={service.docs}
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

      {/* GitHub MCP */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">GitHub MCP (Stdio)</h2>
        <div className="card">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-medium text-gray-900">GitHub MCP Server</h3>
                <p className="text-sm text-gray-600">GitHub repos, issues, PRs ve actions'ları yönetin</p>
              </div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={verified.github.enabled}
                  onChange={(e) => handleVerifiedMCPChange('github', 'enabled', e.target.checked)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">Aktif</span>
              </label>
            </div>

            {verified.github.enabled && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Command Path
                  </label>
                  <input
                    type="text"
                    value={verified.github.command}
                    onChange={(e) => handleVerifiedMCPChange('github', 'command', e.target.value)}
                    placeholder="%LOCALAPPDATA%\\Programs\\mcp\\github-mcp-server\\github-mcp-server.exe"
                    className="input"
                    aria-label="GitHub MCP Command Path"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Args
                  </label>
                  <input
                    type="text"
                    value={verified.github.args.join(', ')}
                    onChange={(e) => handleVerifiedMCPChange('github', 'args', e.target.value.split(', ').filter(arg => arg.trim()))}
                    placeholder="stdio"
                    className="input"
                    aria-label="GitHub MCP Arguments"
                  />
                </div>

                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={verified.github.readOnly}
                      onChange={(e) => handleVerifiedMCPChange('github', 'readOnly', e.target.checked)}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">Read Only</span>
                  </label>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Toolsets
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['repos', 'issues', 'pull_requests', 'actions'].map((toolset) => (
                      <label key={toolset} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={verified.github.toolsets.includes(toolset)}
                          onChange={(e) => {
                            const currentToolsets = verified.github.toolsets
                            const newToolsets = e.target.checked
                              ? [...currentToolsets, toolset]
                              : currentToolsets.filter(t => t !== toolset)
                            handleVerifiedMCPChange('github', 'toolsets', newToolsets)
                          }}
                          className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 mr-2"
                        />
                        <span className="text-sm text-gray-700 capitalize">{toolset}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="text-sm">
              <a
                href="https://github.com/modelcontextprotocol/github-mcp-server"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-500"
              >
                GitHub MCP Server Dokümantasyonu →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}