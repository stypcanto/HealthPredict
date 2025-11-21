import { useState, useRef, useEffect } from 'react'
import { API_URL } from '../config/api'

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState(() => {
    // Cargar mensajes del localStorage al iniciar
    const saved = localStorage.getItem('chatMessages')
    if (saved) {
      try {
        return JSON.parse(saved)
      } catch (e) {
        return [
          {
            role: 'assistant',
            content: '¡Hola! Soy el asistente de HealthPredict Lab. Puedo ayudarte con preguntas sobre análisis de datos clínicos, modelos predictivos, machine learning en salud y más. ¿En qué puedo ayudarte?',
          },
        ]
      }
    }
    return [
      {
        role: 'assistant',
        content: '¡Hola! 👋 Soy el asistente de HealthPredict Lab. Estoy súper emocionado de ayudarte con todo lo relacionado a nuestra plataforma de investigación en IA y salud. Puedo contarte sobre nuestros datasets, el sandbox de modelos, la biblioteca de código y nuestros avances. ¿Qué te gustaría saber? 🚀',
      },
    ]
  })
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  // Guardar mensajes en localStorage cada vez que cambien
  useEffect(() => {
    localStorage.setItem('chatMessages', JSON.stringify(messages))
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) {
      scrollToBottom()
      inputRef.current?.focus()
    }
  }, [messages, isOpen])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = { role: 'user', content: input.trim() }
    const newMessages = [...messages, userMessage]
    setMessages(newMessages)
    setInput('')
    setIsLoading(true)

    try {
      console.log('📤 Enviando mensaje a:', API_URL)
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: newMessages,
        }),
      })

      console.log('📥 Respuesta recibida:', response.status, response.statusText)

      if (!response.ok) {
        const errorText = await response.text()
        console.error('❌ Error en respuesta:', response.status, errorText)
        throw new Error(`Error ${response.status}: ${response.statusText}`)
      }

      const data = await response.json()
      console.log('✅ Datos recibidos:', data)

      if (data.error) {
        throw new Error(data.error)
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: data.message }])
    } catch (error) {
      console.error('❌ Error completo:', error)
      console.error('🔍 API URL usada:', API_URL)
      console.error('🔍 Tipo de error:', error.name)
      console.error('🔍 Mensaje de error:', error.message)
      
      let errorMessage = 'Lo siento, hubo un error al procesar tu mensaje. '

      if (error.message.includes('Failed to fetch') || error.message.includes('NetworkError')) {
        errorMessage += `No se pudo conectar con el servidor backend. `
        errorMessage += `Verifica que la URL del API esté configurada correctamente (${API_URL}). `
        errorMessage += `Si estás en producción, asegúrate de configurar VITE_API_URL en Vercel.`
      } else if (error.message.includes('API key')) {
        errorMessage += 'Por favor, verifica que la API key de OpenAI esté configurada correctamente en el backend.'
      } else if (error.message.includes('404')) {
        errorMessage += `El endpoint no fue encontrado. Verifica que la URL del backend sea correcta (${API_URL}).`
      } else if (error.message.includes('CORS')) {
        errorMessage += 'Error de CORS. Verifica que el backend permita requests desde tu dominio.'
      } else {
        errorMessage += `Error: ${error.message}. Por favor, intenta nuevamente.`
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: errorMessage,
        },
      ])
    } finally {
      setIsLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleNewChat = () => {
    const initialMessage = [
      {
        role: 'assistant',
        content: '¡Hola! 👋 Soy el asistente de HealthPredict Lab. Estoy súper emocionado de ayudarte con todo lo relacionado a nuestra plataforma de investigación en IA y salud. Puedo contarte sobre nuestros datasets, el sandbox de modelos, la biblioteca de código y nuestros avances. ¿Qué te gustaría saber? 🚀',
      },
    ]
    setMessages(initialMessage)
    localStorage.setItem('chatMessages', JSON.stringify(initialMessage))
  }

  return (
    <>
      {/* Botón flotante */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-large flex items-center justify-center transition-all duration-300 ${
          isOpen
            ? 'bg-gray-600 hover:bg-gray-700'
            : 'bg-gradient-to-br from-clinical-blue-500 to-health-green-500 hover:from-clinical-blue-600 hover:to-health-green-600'
        }`}
        aria-label="Abrir chat"
      >
        {isOpen ? (
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        )}
        {!isOpen && messages.length > 1 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs text-white font-bold">
            {messages.length - 1}
          </span>
        )}
      </button>

      {/* Panel del chat */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[600px] max-h-[calc(100vh-6rem)] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-clinical-blue-500 to-health-green-500 text-white px-4 py-3 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <h3 className="text-sm font-bold">Asistente IA</h3>
                <p className="text-xs text-blue-100">HealthPredict Lab</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={handleNewChat}
                className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
                title="Nuevo chat"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                    message.role === 'user'
                      ? 'bg-clinical-blue-500 text-white'
                      : 'bg-white text-gray-900 shadow-soft border border-gray-200'
                  }`}
                >
                  {message.role === 'assistant' && (
                    <div className="flex items-center mb-1">
                      <div className="w-5 h-5 bg-clinical-blue-500 rounded-full flex items-center justify-center mr-1.5">
                        <span className="text-white text-xs font-bold">H</span>
                      </div>
                      <span className="text-xs font-semibold text-gray-600">HealthPredict</span>
                    </div>
                  )}
                  <div className="whitespace-pre-wrap break-words text-sm">{message.content}</div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-900 shadow-soft border border-gray-200 rounded-2xl px-3 py-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 bg-clinical-blue-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">H</span>
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 bg-white p-3">
            <div className="flex items-end space-x-2">
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Escribe tu mensaje..."
                  rows={1}
                  className="w-full px-3 py-2 pr-10 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-clinical-blue-500 focus:border-transparent resize-none max-h-24 overflow-y-auto"
                  style={{ minHeight: '40px' }}
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className={`absolute right-1.5 bottom-1.5 p-1.5 rounded-lg transition-all ${
                    input.trim() && !isLoading
                      ? 'bg-clinical-blue-500 text-white hover:bg-clinical-blue-600'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </>
  )
}

export default ChatWidget

