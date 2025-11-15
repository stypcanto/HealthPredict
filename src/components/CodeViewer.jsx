import { useState } from 'react'

const CodeViewer = ({ code, language = 'python', title, description, onRun }) => {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Simple syntax highlighting for Python
  const highlightCode = (code) => {
    const keywords = ['import', 'from', 'def', 'class', 'if', 'else', 'elif', 'for', 'while', 'return', 'try', 'except', 'with', 'as', 'in', 'and', 'or', 'not', 'True', 'False', 'None']
    const builtins = ['print', 'len', 'range', 'str', 'int', 'float', 'list', 'dict', 'set', 'tuple', 'pd', 'np', 'plt', 'sns']
    
    // Escape HTML first
    let highlighted = code
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
    
    // Highlight comments
    highlighted = highlighted.replace(/(#.*$)/gm, '<span style="color: #6b7280;">$1</span>')
    
    // Highlight strings (handle both single and double quotes)
    highlighted = highlighted.replace(/(".*?"|'.*?')/g, '<span style="color: #34d399;">$1</span>')
    
    // Highlight numbers
    highlighted = highlighted.replace(/(\b\d+\.?\d*\b)/g, '<span style="color: #60a5fa;">$1</span>')
    
    // Highlight keywords
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b(${keyword})\\b`, 'g')
      highlighted = highlighted.replace(regex, '<span style="color: #c084fc; font-weight: 600;">$1</span>')
    })
    
    // Highlight builtins
    builtins.forEach(builtin => {
      const regex = new RegExp(`\\b(${builtin})\\b`, 'g')
      highlighted = highlighted.replace(regex, '<span style="color: #22d3ee;">$1</span>')
    })
    
    return highlighted
  }

  return (
    <div className="card">
      {title && (
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
          {description && (
            <p className="text-gray-600 text-sm">{description}</p>
          )}
        </div>
      )}
      
      <div className="relative">
        <div className="flex items-center justify-between bg-gray-800 text-gray-300 px-4 py-2 rounded-t-lg">
          <span className="text-sm font-medium">{language}</span>
          <div className="flex items-center gap-2">
            <button
              onClick={copyToClipboard}
              className="text-xs px-3 py-1 bg-gray-700 hover:bg-gray-600 rounded transition-colors"
            >
              {copied ? '✓ Copiado' : 'Copiar'}
            </button>
            {onRun && (
              <button
                onClick={onRun}
                className="text-xs px-3 py-1 bg-clinical-blue-600 hover:bg-clinical-blue-700 rounded transition-colors text-white"
              >
                ▶ Ejecutar
              </button>
            )}
          </div>
        </div>
        <div className="bg-gray-900 rounded-b-lg p-4 overflow-x-auto">
          <pre className="text-sm text-gray-100 font-mono">
            <code dangerouslySetInnerHTML={{ __html: highlightCode(code) }} />
          </pre>
        </div>
      </div>
    </div>
  )
}

export default CodeViewer

