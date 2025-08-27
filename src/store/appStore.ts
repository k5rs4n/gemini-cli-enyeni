import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type GeminiModel = 'gemini-2.5-pro' | 'gemini-2.5-flash'
export type SafeMode = 'ask' | 'auto' | 'off'

export interface ApiKeys {
  COMPOSIO_API_KEY: string
  GITHUB_PERSONAL_ACCESS_TOKEN: string
  GEMINI_API_KEY: string
}

export interface VerifiedMCP {
  gmail: {
    enabled: boolean
    url: string
  }
  googlesheets: {
    enabled: boolean
    url: string
  }
  slack: {
    enabled: boolean
    url: string
  }
  notion: {
    enabled: boolean
    url: string
  }
  linear: {
    enabled: boolean
    url: string
  }
  apify: {
    enabled: boolean
    url: string
  }
  supabase: {
    enabled: boolean
    url: string
  }
  github: {
    enabled: boolean
    command: string
    args: string[]
    readOnly: boolean
    toolsets: string[]
  }
}

export interface CustomMCP {
  name: string
  type: 'http' | 'stdio'
  url?: string
  sse?: boolean
  headers?: Record<string, string>
  command?: string
  args?: string[]
  env?: Record<string, string>
}

export interface AppState {
  // Core settings
  model: GeminiModel
  safeMode: SafeMode
  telemetry: boolean

  // API Keys
  keys: ApiKeys

  // Verified MCP servers
  verified: VerifiedMCP

  // Custom MCP servers
  custom: CustomMCP[]

  // Logs
  logs: string[]

  // Actions
  setModel: (model: GeminiModel) => void
  setSafeMode: (safeMode: SafeMode) => void
  setTelemetry: (telemetry: boolean) => void

  updateKey: (key: keyof ApiKeys, value: string) => void

  updateVerifiedMCP: (service: keyof VerifiedMCP, updates: Partial<VerifiedMCP[keyof VerifiedMCP]>) => void

  addCustomMCP: (mcp: CustomMCP) => void
  updateCustomMCP: (index: number, updates: Partial<CustomMCP>) => void
  removeCustomMCP: (index: number) => void

  addLog: (message: string) => void
  clearLogs: () => void

  resetToDefaults: () => void
}

const defaultState = {
  model: 'gemini-2.5-pro' as GeminiModel,
  safeMode: 'ask' as SafeMode,
  telemetry: true,
  keys: {
    COMPOSIO_API_KEY: '',
    GITHUB_PERSONAL_ACCESS_TOKEN: '',
    GEMINI_API_KEY: ''
  },
  verified: {
    gmail: { enabled: false, url: '' },
    googlesheets: { enabled: false, url: '' },
    slack: { enabled: false, url: '' },
    notion: { enabled: false, url: '' },
    linear: { enabled: false, url: '' },
    apify: { enabled: false, url: '' },
    supabase: { enabled: false, url: '' },
    github: {
      enabled: false,
      command: '%LOCALAPPDATA%\\Programs\\mcp\\github-mcp-server\\github-mcp-server.exe',
      args: ['stdio'],
      readOnly: false,
      toolsets: ['repos', 'issues', 'pull_requests', 'actions']
    }
  },
  custom: [] as CustomMCP[],
  logs: [] as string[]
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...defaultState,

      setModel: (model) => set({ model }),
      setSafeMode: (safeMode) => set({ safeMode }),
      setTelemetry: (telemetry) => set({ telemetry }),

      updateKey: (key, value) =>
        set((state) => ({
          keys: { ...state.keys, [key]: value }
        })),

      updateVerifiedMCP: (service, updates) =>
        set((state) => ({
          verified: {
            ...state.verified,
            [service]: { ...state.verified[service], ...updates }
          }
        })),

      addCustomMCP: (mcp) =>
        set((state) => ({
          custom: [...state.custom, mcp]
        })),

      updateCustomMCP: (index, updates) =>
        set((state) => ({
          custom: state.custom.map((mcp, i) =>
            i === index ? { ...mcp, ...updates } : mcp
          )
        })),

      removeCustomMCP: (index) =>
        set((state) => ({
          custom: state.custom.filter((_, i) => i !== index)
        })),

      addLog: (message) =>
        set((state) => ({
          logs: [...state.logs, `${new Date().toISOString()}: ${message}`]
        })),

      clearLogs: () => set({ logs: [] }),

      resetToDefaults: () => set(defaultState)
    }),
    {
      name: 'gemini-cli-mcp-manager',
      version: 1
    }
  )
)