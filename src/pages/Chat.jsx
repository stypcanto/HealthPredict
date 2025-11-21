import ChatBot from '../components/ChatBot'

const Chat = () => {
  return (
    <div className="w-full py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="section-title">Asistente IA</h1>
          <p className="section-subtitle">
            Haz preguntas sobre análisis de datos clínicos, modelos predictivos, machine learning en salud y más.
            <br />
            Tu asistente inteligente está aquí para ayudarte.
          </p>
        </div>

        {/* Chat Component */}
        <ChatBot />

        {/* Info Section */}
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <div className="card text-center">
            <div className="w-12 h-12 bg-clinical-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-clinical-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Análisis de Datos</h3>
            <p className="text-sm text-gray-600">
              Pregunta sobre técnicas de análisis, limpieza de datos y visualizaciones
            </p>
          </div>

          <div className="card text-center">
            <div className="w-12 h-12 bg-health-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-health-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Modelos Predictivos</h3>
            <p className="text-sm text-gray-600">
              Consulta sobre algoritmos, entrenamiento y evaluación de modelos
            </p>
          </div>

          <div className="card text-center">
            <div className="w-12 h-12 bg-clinical-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-clinical-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Guías y Tutoriales</h3>
            <p className="text-sm text-gray-600">
              Obtén ayuda paso a paso con ejemplos prácticos y código
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Chat

