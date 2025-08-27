import { useAppStore } from '../store/appStore'
import { Link } from 'react-router-dom'
import {
  CpuChipIcon,
  KeyIcon,
  CogIcon,
  PlusCircleIcon,
  EyeIcon,
  ArrowUpTrayIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ChartBarIcon,
  SparklesIcon
} from '@heroicons/react/24/outline'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

export default function Dashboard() {
  const {
    model,
    safeMode,
    telemetry,
    keys,
    verified,
    custom,
    logs,
    setModel,
    setSafeMode,
    setTelemetry
  } = useAppStore()

  // Calculate stats
  const totalKeys = Object.values(keys).filter(key => key.trim() !== '').length
  const enabledVerifiedMCP = Object.values(verified).filter(mcp => mcp.enabled).length
  const totalCustomMCP = custom.length

  const stats = [
    {
      name: 'API Keys',
      value: `${totalKeys}/3`,
      description: 'configured',
      icon: KeyIcon,
      status: totalKeys === 3 ? 'success' : totalKeys > 0 ? 'warning' : 'error'
    },
    {
      name: 'Verified MCP',
      value: `${enabledVerifiedMCP}/8`,
      description: 'enabled',
      icon: CogIcon,
      status: enabledVerifiedMCP > 0 ? 'info' : 'neutral'
    },
    {
      name: 'Custom MCP',
      value: totalCustomMCP.toString(),
      description: 'total',
      icon: PlusCircleIcon,
      status: totalCustomMCP > 0 ? 'info' : 'neutral'
    },
    {
      name: 'Activity Logs',
      value: logs.length.toString(),
      description: 'entries',
      icon: ChartBarIcon,
      status: logs.length > 0 ? 'info' : 'neutral'
    }
  ]

  const quickActions = [
    { name: 'Generate Workflow', href: '/workflows', icon: SparklesIcon, description: 'AI workflow creation' },
    { name: 'Preview Config', href: '/preview', icon: EyeIcon, description: 'View generated files' },
    { name: 'Export Settings', href: '/settings', icon: ArrowUpTrayIcon, description: 'Download configuration' }
  ]

  return (
    <div className="space-y-8">
      {/* Gemini-style Header */}
      <div className="gemini-card">
        <div className="flex items-center space-x-4 mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
            <CpuChipIcon className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
              Dashboard
            </h1>
            <p className="text-lg" style={{ color: 'var(--color-text-secondary)' }}>
              Manage your Gemini CLI configuration and MCP servers
            </p>
          </div>
        </div>

        {/* Core Settings */}
        <div className="gemini-grid-cols-3 gap-6">
          {/* Model Selection */}
          <div className="gemini-form-group">
            <label className="gemini-form-label flex items-center space-x-2">
              <CpuChipIcon className="gemini-icon" />
              <span>Gemini Model</span>
            </label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value as 'gemini-2.5-pro' | 'gemini-2.5-flash')}
              className="gemini-input"
              aria-label="Gemini Model Selection"
            >
              <option value="gemini-2.5-pro">gemini-2.5-pro</option>
              <option value="gemini-2.5-flash">gemini-2.5-flash</option>
            </select>
            <p className="gemini-form-help">Choose the AI model to use</p>
          </div>

          {/* Safe Mode */}
          <div className="gemini-form-group">
            <label className="gemini-form-label flex items-center space-x-2">
              <ExclamationTriangleIcon className="gemini-icon" />
              <span>Safe Mode</span>
            </label>
            <select
              value={safeMode}
              onChange={(e) => setSafeMode(e.target.value as 'ask' | 'auto' | 'off')}
              className="gemini-input"
              aria-label="Safe Mode Selection"
            >
              <option value="ask">Ask</option>
              <option value="auto">Auto</option>
              <option value="off">Off</option>
            </select>
            <p className="gemini-form-help">Behavior for potentially dangerous operations</p>
          </div>

          {/* Telemetry */}
          <div className="gemini-form-group">
            <label className="gemini-form-label flex items-center space-x-2">
              <ChartBarIcon className="gemini-icon" />
              <span>Telemetry</span>
            </label>
            <div className="flex items-center space-x-3 mt-2">
              <button
                type="button"
                onClick={() => setTelemetry(!telemetry)}
                className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 ${
                  telemetry ? 'bg-blue-600' : 'bg-gray-200'
                }`}
                role="switch"
                aria-checked={telemetry}
              >
                <span
                  aria-hidden="true"
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                    telemetry ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
              <span className="text-sm font-medium" style={{ color: 'var(--color-text-primary)' }}>
                {telemetry ? 'Enabled' : 'Disabled'}
              </span>
            </div>
            <p className="gemini-form-help">Share usage statistics</p>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="gemini-grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="gemini-card gemini-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                    {stat.name}
                  </p>
                  <p className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
                    {stat.value}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                    {stat.description}
                  </p>
                </div>
                <div className={`p-3 rounded-lg gemini-status gemini-status-${stat.status}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="gemini-card">
        <h2 className="text-xl font-semibold mb-6" style={{ color: 'var(--color-text-primary)' }}>
          Quick Actions
        </h2>

        <div className="gemini-grid-cols-3 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon
            return (
              <Link
                key={action.name}
                to={action.href}
                className="gemini-workflow-card"
              >
                <Icon className="w-8 h-8 mb-3" style={{ color: 'var(--color-primary)' }} />
                <h3 className="gemini-workflow-title">{action.name}</h3>
                <p className="gemini-workflow-description">{action.description}</p>
              </Link>
            )
          })}
        </div>
      </div>

      {/* Recent Activity */}
      {logs.length > 0 && (
        <div className="gemini-card">
          <h2 className="text-xl font-semibold mb-6" style={{ color: 'var(--color-text-primary)' }}>
            Recent Activity
          </h2>

          <div className="space-y-3 max-h-64 overflow-y-auto">
            {logs.slice(-8).reverse().map((log, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 rounded-lg" style={{ backgroundColor: 'var(--color-surface-hover)' }}>
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <p className="text-sm flex-1" style={{ color: 'var(--color-text-secondary)' }}>{log}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Getting Started Guide */}
      {totalKeys === 0 && (
        <div className="gemini-card" style={{ backgroundColor: 'rgb(26 115 232 / 0.05)', borderColor: 'rgb(26 115 232 / 0.2)' }}>
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <CheckCircleIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-text-primary)' }}>
                Get Started
              </h3>
              <p className="mb-4" style={{ color: 'var(--color-text-secondary)' }}>
                Configure your API keys to start using Gemini CLI MCP Manager.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/keys">
                  <Button className="gemini-button-primary">
                    Configure API Keys
                  </Button>
                </Link>
                <Link to="/mcp/verified">
                  <Button variant="secondary" className="gemini-button-secondary">
                    Explore MCP Servers
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}