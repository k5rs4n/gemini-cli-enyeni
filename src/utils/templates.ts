import { useAppStore } from '../store/appStore'

export const generateSettingsJson = () => {
  const state = useAppStore.getState()

  const mcpServers: any = {}

  // Add Composio verified MCPs
  Object.entries(state.verified).forEach(([service, config]) => {
    if (service === 'github') return // GitHub is handled separately

    if (config.enabled && config.url) {
      const serviceName = service === 'googlesheets' ? 'sheets' : service
      const envName = `COMPOSIO_URL_${serviceName.toUpperCase()}`

      mcpServers[`composio-${service}`] = {
        type: 'http',
        url: `\${env:${envName}}`,
        headers: {
          'x-api-key': '${env:COMPOSIO_API_KEY}'
        },
        sse: true
      }
    }
  })

  // Add GitHub MCP
  if (state.verified.github.enabled) {
    mcpServers['github'] = {
      command: state.verified.github.command,
      args: ['stdio'],
      env: {
        GITHUB_PERSONAL_ACCESS_TOKEN: '${env:GITHUB_PERSONAL_ACCESS_TOKEN}',
        GITHUB_TOOLSETS: state.verified.github.toolsets.join(','),
        GITHUB_READ_ONLY: state.verified.github.readOnly.toString()
      }
    }
  }

  // Add custom MCPs
  state.custom.forEach(mcp => {
    if (mcp.type === 'http') {
      mcpServers[mcp.name] = {
        type: 'http',
        url: mcp.url,
        headers: mcp.headers,
        sse: mcp.sse
      }
    } else if (mcp.type === 'stdio') {
      mcpServers[mcp.name] = {
        command: mcp.command,
        args: mcp.args,
        env: mcp.env
      }
    }
  })

  const settings = {
    model: state.model,
    safeMode: state.safeMode,
    telemetry: {
      enabled: state.telemetry
    },
    mcpServers
  }

  return JSON.stringify(settings, null, 2)
}

export const generateApplyPs1 = () => {
  const state = useAppStore.getState()

  let setxCommands = ''

  // Add API keys
  if (state.keys.COMPOSIO_API_KEY) {
    setxCommands += `if ("${state.keys.COMPOSIO_API_KEY}" -ne "") { cmd /c 'setx COMPOSIO_API_KEY "${state.keys.COMPOSIO_API_KEY}"' | Out-Null }\n`
  }
  if (state.keys.GITHUB_PERSONAL_ACCESS_TOKEN) {
    setxCommands += `if ("${state.keys.GITHUB_PERSONAL_ACCESS_TOKEN}" -ne "") { cmd /c 'setx GITHUB_PERSONAL_ACCESS_TOKEN "${state.keys.GITHUB_PERSONAL_ACCESS_TOKEN}"' | Out-Null }\n`
  }
  if (state.keys.GEMINI_API_KEY) {
    setxCommands += `if ("${state.keys.GEMINI_API_KEY}" -ne "") { cmd /c 'setx GEMINI_API_KEY "${state.keys.GEMINI_API_KEY}"' | Out-Null }\n`
  }

  // Add Composio URLs
  Object.entries(state.verified).forEach(([service, config]) => {
    if (service === 'github') return

    if (config.enabled && config.url) {
      const serviceName = service === 'googlesheets' ? 'sheets' : service
      const envName = `COMPOSIO_URL_${serviceName.toUpperCase()}`
      setxCommands += `if ("${config.url}" -ne "") { cmd /c 'setx ${envName} "${config.url}"' | Out-Null }\n`
    }
  })

  return `param([string]$Model = "${state.model}")
$ErrorActionPreference = "Stop"
function Title($t){ Write-Host "\\n==== $t ===="\\n" -ForegroundColor Cyan }

Title "Env Değerleri Yazılıyor"
${setxCommands}
Title "settings.json Kopyalanıyor"
$home = $env:USERPROFILE
$gemini = Join-Path $home ".gemini"
if (-not (Test-Path $gemini)) { New-Item -ItemType Directory -Path $gemini | Out-Null }
Copy-Item -Force "$PSScriptRoot/settings.json" (Join-Path $gemini "settings.json")

try { gemini -v | Out-Null } catch { }
Write-Host "Tamamlandı." -ForegroundColor Green`
}

export const generateEnvCmd = () => {
  const state = useAppStore.getState()

  let setxCommands = ''

  // Add API keys
  if (state.keys.COMPOSIO_API_KEY) {
    setxCommands += `setx COMPOSIO_API_KEY "${state.keys.COMPOSIO_API_KEY}"\n`
  }
  if (state.keys.GITHUB_PERSONAL_ACCESS_TOKEN) {
    setxCommands += `setx GITHUB_PERSONAL_ACCESS_TOKEN "${state.keys.GITHUB_PERSONAL_ACCESS_TOKEN}"\n`
  }
  if (state.keys.GEMINI_API_KEY) {
    setxCommands += `setx GEMINI_API_KEY "${state.keys.GEMINI_API_KEY}"\n`
  }

  // Add Composio URLs
  Object.entries(state.verified).forEach(([service, config]) => {
    if (service === 'github') return

    if (config.enabled && config.url) {
      const serviceName = service === 'googlesheets' ? 'sheets' : service
      const envName = `COMPOSIO_URL_${serviceName.toUpperCase()}`
      setxCommands += `setx ${envName} "${config.url}"\n`
    }
  })

  return `@echo off
REM Anahtarlar
${setxCommands}
echo Degerler yazildi. Yeni bir terminal acmayi unutmayin.
pause`
}