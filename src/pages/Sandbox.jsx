import { useState } from 'react'

const Sandbox = () => {
  const [step, setStep] = useState(1)
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('')
  const [fileUploaded, setFileUploaded] = useState(false)

  const algorithms = [
    {
      id: 'logistic',
      name: 'Regresión Logística',
      description: 'Ideal para clasificación binaria. Rápido y interpretable.',
      icon: '📊',
    },
    {
      id: 'random-forest',
      name: 'Random Forest',
      description: 'Robusto y maneja bien datos no lineales. Alta precisión.',
      icon: '🌲',
    },
    {
      id: 'xgboost',
      name: 'XGBoost',
      description: 'Alto rendimiento. Excelente para competencias y producción.',
      icon: '⚡',
    },
    {
      id: 'neural-network',
      name: 'Red Neuronal',
      description: 'Modelos complejos. Requiere más datos y tiempo de entrenamiento.',
      icon: '🧠',
    },
  ]

  return (
    <div className="w-full py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="section-title">Sandbox de Modelos Predictivos</h1>
          <p className="section-subtitle">
            Entrena modelos de machine learning directamente en tu navegador.
            <br />
            Sube un CSV, selecciona un algoritmo y visualiza los resultados en tiempo real.
          </p>
        </div>

        {/* Steps Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                      step >= num
                        ? 'bg-clinical-blue-500 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {step > num ? '✓' : num}
                  </div>
                  <div className="mt-2 text-xs text-gray-600 text-center">
                    {num === 1 && 'Subir Datos'}
                    {num === 2 && 'Configurar'}
                    {num === 3 && 'Entrenar'}
                    {num === 4 && 'Resultados'}
                  </div>
                </div>
                {num < 4 && (
                  <div
                    className={`flex-1 h-1 mx-2 ${
                      step > num ? 'bg-clinical-blue-500' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="card max-w-4xl mx-auto">
          {/* Step 1: Upload */}
          {step === 1 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-clinical-blue-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-clinical-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Sube tu Dataset</h2>
              <p className="text-gray-600 mb-8">
                Selecciona un archivo CSV con tus datos. Asegúrate de que la primera fila contenga los nombres de las columnas.
              </p>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 hover:border-clinical-blue-500 transition-colors">
                <input
                  type="file"
                  accept=".csv"
                  className="hidden"
                  id="file-upload"
                  onChange={(e) => {
                    if (e.target.files.length > 0) {
                      setFileUploaded(true)
                      setTimeout(() => setStep(2), 500)
                    }
                  }}
                />
                <label
                  htmlFor="file-upload"
                  className="cursor-pointer flex flex-col items-center"
                >
                  <svg className="w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  <span className="text-clinical-blue-600 font-semibold mb-2">
                    Haz clic para seleccionar un archivo
                  </span>
                  <span className="text-sm text-gray-500">o arrastra y suelta aquí</span>
                </label>
              </div>
              {fileUploaded && (
                <div className="mt-4 text-health-green-600 font-medium">
                  ✓ Archivo cargado correctamente
                </div>
              )}
            </div>
          )}

          {/* Step 2: Configure */}
          {step === 2 && (
            <div className="py-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Selecciona el Algoritmo</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {algorithms.map((algo) => (
                  <button
                    key={algo.id}
                    onClick={() => setSelectedAlgorithm(algo.id)}
                    className={`p-6 rounded-xl border-2 text-left transition-all ${
                      selectedAlgorithm === algo.id
                        ? 'border-clinical-blue-500 bg-clinical-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-3xl mb-3">{algo.icon}</div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{algo.name}</h3>
                    <p className="text-sm text-gray-600">{algo.description}</p>
                  </button>
                ))}
              </div>
              <div className="flex justify-end gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="btn-secondary"
                >
                  Atrás
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!selectedAlgorithm}
                  className={`btn-primary ${!selectedAlgorithm ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  Continuar
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Train */}
          {step === 3 && (
            <div className="py-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Entrenando Modelo</h2>
              <div className="bg-gray-50 rounded-xl p-8 mb-6">
                <div className="flex items-center justify-center mb-4">
                  <div className="animate-spin rounded-full h-16 w-16 border-4 border-clinical-blue-200 border-t-clinical-blue-600"></div>
                </div>
                <p className="text-center text-gray-600 mb-4">
                  Entrenando modelo con {selectedAlgorithm}...
                </p>
                <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                  <div className="bg-clinical-blue-600 h-2 rounded-full animate-pulse" style={{ width: '75%' }}></div>
                </div>
                <p className="text-center text-sm text-gray-500">75% completado</p>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={() => {
                    setTimeout(() => setStep(4), 2000)
                  }}
                  className="btn-primary"
                >
                  Ver Resultados
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Results */}
          {step === 4 && (
            <div className="py-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Resultados del Modelo</h2>
              
              {/* Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-clinical-blue-50 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-clinical-blue-600 mb-1">0.87</div>
                  <div className="text-sm text-gray-600">Precisión</div>
                </div>
                <div className="bg-health-green-50 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-health-green-600 mb-1">0.85</div>
                  <div className="text-sm text-gray-600">Recall</div>
                </div>
                <div className="bg-clinical-blue-50 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-clinical-blue-600 mb-1">0.86</div>
                  <div className="text-sm text-gray-600">F1-Score</div>
                </div>
                <div className="bg-health-green-50 rounded-xl p-4 text-center">
                  <div className="text-3xl font-bold text-health-green-600 mb-1">0.91</div>
                  <div className="text-sm text-gray-600">AUC-ROC</div>
                </div>
              </div>

              {/* Confusion Matrix Placeholder */}
              <div className="bg-gray-50 rounded-xl p-8 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Matriz de Confusión</h3>
                <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
                  <div></div>
                  <div className="text-center text-sm font-semibold text-gray-700">Predicho: No</div>
                  <div className="text-center text-sm font-semibold text-gray-700">Predicho: Sí</div>
                  <div className="text-sm font-semibold text-gray-700">Real: No</div>
                  <div className="bg-white rounded-lg p-4 text-center font-bold text-gray-900">850</div>
                  <div className="bg-red-100 rounded-lg p-4 text-center font-bold text-red-700">120</div>
                  <div className="text-sm font-semibold text-gray-700">Real: Sí</div>
                  <div className="bg-red-100 rounded-lg p-4 text-center font-bold text-red-700">80</div>
                  <div className="bg-green-100 rounded-lg p-4 text-center font-bold text-green-700">950</div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4">
                <button className="btn-primary">
                  Descargar Modelo
                </button>
                <button className="btn-secondary">
                  Exportar Métricas
                </button>
                <button
                  onClick={() => {
                    setStep(1)
                    setSelectedAlgorithm('')
                    setFileUploaded(false)
                  }}
                  className="btn-secondary"
                >
                  Nuevo Modelo
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="mt-12 card bg-gradient-to-br from-gray-50 to-white">
          <h3 className="text-xl font-bold text-gray-900 mb-4">¿Cómo funciona el Sandbox?</h3>
          <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600">
            <div>
              <div className="font-semibold text-gray-900 mb-2">1. Sube tus datos</div>
              <p>Formato CSV con primera fila como encabezados. El sistema detectará automáticamente las columnas.</p>
            </div>
            <div>
              <div className="font-semibold text-gray-900 mb-2">2. Selecciona algoritmo</div>
              <p>Elige entre diferentes algoritmos de machine learning según tu caso de uso y necesidades.</p>
            </div>
            <div>
              <div className="font-semibold text-gray-900 mb-2">3. Visualiza resultados</div>
              <p>Obtén métricas detalladas, matrices de confusión y curvas ROC para evaluar tu modelo.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sandbox

