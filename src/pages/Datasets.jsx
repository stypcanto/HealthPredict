import { Link } from 'react-router-dom'

const Datasets = () => {
  const datasets = [
    {
      id: '001',
      title: 'Predicción de Ausentismo en Citas',
      description: 'Dataset sintético para predecir la probabilidad de ausentismo en citas médicas basado en factores demográficos, históricos y contextuales.',
      variables: 12,
      records: '10,000',
      category: 'Gestión Clínica',
      status: 'Disponible',
      tags: ['Ausentismo', 'Citas', 'Predicción'],
    },
    {
      id: '002',
      title: 'Riesgo de Anemia Infantil',
      description: 'Dataset sintético para identificar factores de riesgo de anemia en población infantil, incluyendo variables nutricionales y socioeconómicas.',
      variables: 15,
      records: '5,000',
      category: 'Salud Pública',
      status: 'Disponible',
      tags: ['Anemia', 'Infantil', 'Nutrición'],
    },
    {
      id: '003',
      title: 'Predicción de Reingresos Hospitalarios',
      description: 'Dataset sintético para predecir la probabilidad de reingreso hospitalario en los 30 días posteriores al alta.',
      variables: 20,
      records: '15,000',
      category: 'Gestión Hospitalaria',
      status: 'Próximamente',
      tags: ['Reingresos', 'Hospital', 'Alta'],
    },
  ]

  return (
    <div className="w-full py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="section-title">Catálogo de Datasets</h1>
          <p className="section-subtitle">
            Repositorio curado de datasets anonimizados y sintéticos para análisis predictivo en salud.
            <br />
            Cada dataset incluye ficha técnica, diccionario de variables, visualizaciones y ejemplos de modelos.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-4">
          <button className="px-4 py-2 bg-clinical-blue-500 text-white rounded-lg font-medium hover:bg-clinical-blue-600 transition-colors">
            Todos
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors">
            Gestión Clínica
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors">
            Salud Pública
          </button>
          <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors">
            Gestión Hospitalaria
          </button>
        </div>

        {/* Datasets Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {datasets.map((dataset) => (
            <div key={dataset.id} className="card group hover:shadow-large">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="text-xs font-semibold text-clinical-blue-600 bg-clinical-blue-50 px-2 py-1 rounded">
                    Dataset {dataset.id}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mt-2 mb-2 group-hover:text-clinical-blue-600 transition-colors">
                    {dataset.title}
                  </h3>
                </div>
                {dataset.status === 'Disponible' ? (
                  <span className="text-xs font-semibold text-health-green-600 bg-health-green-50 px-2 py-1 rounded">
                    ✓ Disponible
                  </span>
                ) : (
                  <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    Próximamente
                  </span>
                )}
              </div>

              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {dataset.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {dataset.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <div className="text-gray-500 text-xs">Variables</div>
                  <div className="font-semibold text-gray-900">{dataset.variables}</div>
                </div>
                <div>
                  <div className="text-gray-500 text-xs">Registros</div>
                  <div className="font-semibold text-gray-900">{dataset.records}</div>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-500 mb-2">Categoría: {dataset.category}</div>
                {dataset.status === 'Disponible' && (
                  <Link
                    to={`/datasets/${dataset.id}`}
                    className="block w-full text-center btn-primary text-sm py-2"
                  >
                    Ver Detalles
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-16 card bg-gradient-to-br from-clinical-blue-50 to-health-green-50 border-2 border-clinical-blue-100">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">¿Qué incluye cada dataset?</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-clinical-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Ficha técnica completa</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-clinical-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Diccionario de variables detallado</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-clinical-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Visualizaciones interactivas</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-clinical-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Ejemplos de modelos predictivos</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Formatos disponibles</h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-health-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>CSV para análisis general</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-health-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>JSON para integraciones</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-health-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Parquet para big data</span>
                </li>
                <li className="flex items-start">
                  <svg className="w-5 h-5 text-health-green-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Código Python reproducible</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Datasets

