import { useState, useRef, useEffect } from 'react'
import { API_URL } from '../config/api'

const initialMessage = [
  {
    role: 'assistant',
    content: '¡Hola! 👋 Soy el asistente de HealthPredict Lab. Estoy súper emocionado de ayudarte con todo lo relacionado a nuestra plataforma de investigación en IA y salud. Puedo contarte sobre nuestros datasets, el sandbox de modelos, la biblioteca de código y nuestros avances. ¿Qué te gustaría saber? 🚀',
  },
]

const suggestedQuestions = [
  {
    id: 1,
    text: '¿Qué es HealthPredict Lab?',
    emoji: '🏥',
  },
  {
    id: 2,
    text: '¿Qué datasets están disponibles?',
    emoji: '📊',
  },
  {
    id: 3,
    text: '¿Cómo funciona el Sandbox?',
    emoji: '🧪',
  },
  {
    id: 4,
    text: '¿Dónde puedo ver ejemplos de código?',
    emoji: '💻',
  },
]

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [messages, setMessages] = useState(initialMessage)
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const recognitionRef = useRef(null)

  // Inicializar reconocimiento de voz
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      recognitionRef.current.lang = 'es-ES'

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript
        setInput(transcript)
        setIsListening(false)
        inputRef.current?.focus()
      }

      recognitionRef.current.onerror = (event) => {
        console.error('Error en reconocimiento de voz:', event.error)
        setIsListening(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }
  }, [])

  // Inicializar con conversación nueva cada vez que se recarga la página
  useEffect(() => {
    // Siempre empezar con mensaje inicial (no usar localStorage)
    setMessages(initialMessage)
  }, [])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) {
      scrollToBottom()
      inputRef.current?.focus()
    }
  }, [messages, isOpen])

  const handleSend = async (customInput = null) => {
    const messageToSend = customInput || input.trim()
    if (!messageToSend || isLoading) return

    const userMessage = { role: 'user', content: messageToSend }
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
    setMessages(initialMessage)
    setInput('')
  }

  const handleToggleExpand = () => {
    setIsExpanded(!isExpanded)
  }

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert('Tu navegador no soporta reconocimiento de voz. Por favor, usa Chrome o Edge.')
      return
    }

    if (isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    } else {
      setIsListening(true)
      recognitionRef.current.start()
    }
  }

  const handleSuggestedQuestion = (question) => {
    // Enviar la pregunta con el emoji
    handleSend(`${question.text} ${question.emoji}`)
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
        <div className={`fixed z-50 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-slide-up ${
          isExpanded 
            ? 'top-4 left-4 right-4 bottom-20 sm:bottom-4' 
            : 'bottom-20 right-4 sm:bottom-24 sm:right-6 w-[calc(100vw-2rem)] sm:w-96 h-[600px] max-h-[calc(100vh-6rem)]'
        }`}>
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
                onClick={handleToggleExpand}
                className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
                title={isExpanded ? "Minimizar" : "Expandir"}
              >
                {isExpanded ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9V4.5M9 9H4.5M9 9L3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5m0-4.5l5.25 5.25" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                )}
              </button>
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

            {/* Preguntas sugeridas - Solo mostrar si es el primer mensaje */}
            {messages.length === 1 && messages[0].role === 'assistant' && !isLoading && (
              <div className="space-y-2 mt-4">
                <p className="text-xs text-gray-500 font-medium mb-2 flex items-center">
                  <span className="mr-1">💡</span> Preguntas sugeridas:
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question.id}
                      onClick={() => handleSuggestedQuestion(question)}
                      disabled={isLoading}
                      className="text-left px-4 py-3 bg-white border-2 border-clinical-blue-200 rounded-xl hover:border-clinical-blue-400 hover:bg-clinical-blue-50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-clinical-blue-600 font-bold text-base">{question.id}.</span>
                        <span className="text-base mr-2">{question.emoji}</span>
                        <span className="text-sm text-gray-700 group-hover:text-clinical-blue-700 font-medium flex-1">
                          {question.text}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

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
              {/* Botón de voz */}
              <button
                onClick={handleVoiceInput}
                disabled={isLoading}
                className={`p-2 rounded-lg transition-all ${
                  isListening
                    ? 'bg-red-500 text-white animate-pulse'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                title={isListening ? "Detener grabación" : "Grabar mensaje de voz"}
              >
                {isListening ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                    <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                )}
              </button>
              
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={isListening ? "Escuchando..." : "Escribe tu mensaje..."}
                  rows={1}
                  className="w-full px-3 py-2 pr-10 text-sm border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-clinical-blue-500 focus:border-transparent resize-none max-h-24 overflow-y-auto"
                  style={{ minHeight: '40px' }}
                  disabled={isListening}
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading || isListening}
                  className={`absolute right-1.5 bottom-1.5 p-1.5 rounded-lg transition-all ${
                    input.trim() && !isLoading && !isListening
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
            {isListening && (
              <div className="mt-2 flex items-center space-x-2 text-red-500 text-xs">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span>Escuchando... Di tu mensaje</span>
              </div>
            )}
          </div>
        </div>
      )}

    </>
  )
}

export default ChatWidget

