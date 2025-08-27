import { useState } from 'react'
import { useStore } from '../store/appStore'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { CodePreview } from '../components/CodePreview'
import { useMcpTool } from '../hooks/useMcpTool'
import { SparklesIcon, PlayIcon, DocumentIcon } from '@heroicons/react/24/outline'

export default function WorkflowsPage() {
  const { generateWorkflow, isGenerating } = useMcpTool()
  const [workflowPrompt, setWorkflowPrompt] = useState('')
  const [generatedWorkflow, setGeneratedWorkflow] = useState<string | null>(null)
  const [workflowName, setWorkflowName] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleGenerateWorkflow = async () => {
    if (!workflowPrompt.trim()) {
      setError('Please enter a workflow description')
      return
    }

    try {
      console.log('[DEBUG] Starting workflow generation process...')
      console.log('[DEBUG] Current prompt:', workflowPrompt)
      setError(null)
      const result = await generateWorkflow(workflowPrompt)
      console.log('[DEBUG] Workflow generated successfully:', result.substring(0, 100) + '...')
      setGeneratedWorkflow(result)
    } catch (err) {
      console.error('[DEBUG] Workflow generation failed:', err)
      console.error('[DEBUG] Error details:', err instanceof Error ? err.stack : err)
      setError(err instanceof Error ? err.message : 'Failed to generate workflow')

      // Check if this is an MCP server error
      if (err instanceof Error && err.message.includes('MCP')) {
        console.log('[DEBUG] MCP-related error detected:', err.message)
        setError(`MCP Server Error: ${err.message}`)
      }
    }
  }

  const handleSaveWorkflow = () => {
    if (!generatedWorkflow || !workflowName.trim()) return

    // In a real app, this would save to backend/database
    const blob = new Blob([generatedWorkflow], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${workflowName}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="gemini-card">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
            <SparklesIcon className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text-primary)' }}>
              AI Workflow Generator
            </h1>
            <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
              Generate automated workflows using Gemini AI
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="gemini-card p-4 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center space-x-3">
              <DocumentIcon className="w-8 h-8 text-blue-500" />
              <div>
                <h3 className="font-medium" style={{ color: 'var(--color-text-primary)' }}>
                  Data Processing
                </h3>
                <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                  ETL workflows
                </p>
              </div>
            </div>
          </div>

          <div className="gemini-card p-4 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center space-x-3">
              <SparklesIcon className="w-8 h-8 text-purple-500" />
              <div>
                <h3 className="font-medium" style={{ color: 'var(--color-text-primary)' }}>
                  AI Automation
                </h3>
                <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                  Smart workflows
                </p>
              </div>
            </div>
          </div>

          <div className="gemini-card p-4 hover:shadow-lg transition-shadow cursor-pointer">
            <div className="flex items-center space-x-3">
              <PlayIcon className="w-8 h-8 text-green-500" />
              <div>
                <h3 className="font-medium" style={{ color: 'var(--color-text-primary)' }}>
                  Custom Scripts
                </h3>
                <p className="text-xs" style={{ color: 'var(--color-text-secondary)' }}>
                  Automation scripts
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Workflow Generator */}
      <div className="gemini-card">
        <h2 className="text-xl font-semibold mb-6" style={{ color: 'var(--color-text-primary)' }}>
          Generate New Workflow
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
              Workflow Name
            </label>
            <Input
              type="text"
              placeholder="Enter workflow name..."
              value={workflowName}
              onChange={(e) => setWorkflowName(e.target.value)}
              className="gemini-input"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: 'var(--color-text-primary)' }}>
              Describe your workflow
            </label>
            <textarea
              className="gemini-input min-h-[120px] resize-none"
              placeholder="Describe what you want the workflow to do... (e.g., 'Create a workflow that processes CSV files, analyzes data with AI, and generates reports')"
              value={workflowPrompt}
              onChange={(e) => setWorkflowPrompt(e.target.value)}
              style={{
                backgroundColor: 'var(--color-surface)',
                color: 'var(--color-text-primary)',
                borderColor: 'var(--color-border)',
                borderRadius: '8px'
              }}
            />
          </div>

          {error && (
            <div className="p-3 rounded-lg border" style={{
              backgroundColor: 'var(--color-error-surface)',
              borderColor: 'var(--color-error-border)',
              color: 'var(--color-error-text)'
            }}>
              {error}
            </div>
          )}

          <div className="flex space-x-3">
            <Button
              onClick={handleGenerateWorkflow}
              disabled={isGenerating || !workflowPrompt.trim()}
              className="gemini-button-primary flex-1"
            >
              {isGenerating ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Generating...</span>
                </div>
              ) : (
                <>
                  <SparklesIcon className="w-4 h-4 mr-2" />
                  Generate Workflow
                </>
              )}
            </Button>

            {generatedWorkflow && workflowName && (
              <Button
                onClick={handleSaveWorkflow}
                variant="secondary"
                className="gemini-button-secondary"
              >
                <DocumentIcon className="w-4 h-4 mr-2" />
                Download
              </Button>
            )}
          </div>
        </div>

        {/* Generated Workflow Preview */}
        {generatedWorkflow && (
          <div className="mt-8">
            <h3 className="text-lg font-medium mb-4" style={{ color: 'var(--color-text-primary)' }}>
              Generated Workflow Preview
            </h3>
            <CodePreview
              code={generatedWorkflow}
              language="json"
              filename={`${workflowName}.json`}
            />
          </div>
        )}
      </div>
    </div>
  )
}