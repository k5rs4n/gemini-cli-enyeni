import { useEffect, useRef, useState } from 'react'
import Prism from 'prismjs'
import 'prismjs/themes/prism.css'
import 'prismjs/components/prism-json'
import 'prismjs/components/prism-powershell'
import 'prismjs/components/prism-batch'

interface CodePreviewProps {
  code: string
  language: 'json' | 'powershell' | 'batch'
  title: string
  className?: string
}

export default function CodePreview({ code, language, title, className = '' }: CodePreviewProps) {
  const codeRef = useRef<HTMLElement>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (codeRef.current) {
      Prism.highlightElement(codeRef.current)
    }
  }, [code])

  const getLanguageClass = () => {
    switch (language) {
      case 'json':
        return 'language-json'
      case 'powershell':
        return 'language-powershell'
      case 'batch':
        return 'language-batch'
      default:
        return 'language-text'
    }
  }

  const getLanguageIcon = () => {
    switch (language) {
      case 'json':
        return '📄'
      case 'powershell':
        return '⚡'
      case 'batch':
        return '📋'
      default:
        return '📝'
    }
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy code:', err)
    }
  }

  const lineCount = code.split('\n').length
  const charCount = code.length

  return (
    <div className={`card ${className} overflow-hidden`}>
      {/* Modern Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-white">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white text-sm">
            {getLanguageIcon()}
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{title}</h3>
            <p className="text-xs text-slate-500">
              {lineCount} satır • {charCount} karakter • {language.toUpperCase()}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          {/* Language Badge */}
          <div className="px-2 py-1 bg-slate-100 text-slate-700 text-xs font-medium rounded-md">
            {language.toUpperCase()}
          </div>

          {/* Copy Button */}
          <button
            onClick={copyToClipboard}
            className={`btn text-sm transition-all duration-200 ${
              copied
                ? 'bg-green-500 hover:bg-green-600 text-white'
                : 'btn-secondary hover:bg-slate-200'
            }`}
            title={copied ? 'Kopyalandı!' : 'Kodu kopyala'}
          >
            {copied ? (
              <>
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Kopyalandı!
              </>
            ) : (
              <>
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Kopyala
              </>
            )}
          </button>
        </div>
      </div>

      {/* Code Block with Modern Styling */}
      <div className="relative group">
        {/* Line Numbers Background */}
        <div className="absolute left-0 top-0 bottom-0 w-12 bg-slate-800 border-r border-slate-700 flex flex-col items-center py-4 text-xs text-slate-500 font-mono">
          {Array.from({ length: lineCount }, (_, i) => i + 1).map(num => (
            <div key={num} className="leading-6 h-6 flex items-center">
              {num}
            </div>
          ))}
        </div>

        {/* Code Content */}
        <pre className="bg-slate-900 text-slate-100 p-6 pl-16 overflow-x-auto text-sm leading-6 font-mono border-0 rounded-none">
          <code
            ref={codeRef}
            className={getLanguageClass()}
          >
            {code}
          </code>
        </pre>

        {/* Hover Indicator */}
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="bg-slate-700 text-slate-300 px-3 py-1 rounded text-xs flex items-center space-x-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
            </svg>
            <span>Kodu kopyalamak için butona tıkla</span>
          </div>
        </div>
      </div>

      {/* Footer with File Info */}
      <div className="px-4 py-3 bg-slate-50 border-t border-slate-200">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clipRule="evenodd" />
              </svg>
              <span>{lineCount} lines</span>
            </span>
            <span className="flex items-center space-x-1">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
              </svg>
              <span>{charCount} chars</span>
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="px-2 py-1 bg-slate-200 text-slate-700 rounded text-xs font-medium">
              {language}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}