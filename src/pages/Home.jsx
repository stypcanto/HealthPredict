import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-clinical-blue-50 via-white to-health-green-50 py-20 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              HealthPredict Lab
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
              Laboratorio digital de inteligencia artificial aplicada a la salud 2025.
              <br />
              <span className="text-clinical-blue-600 font-medium">
                Datos • Análisis • Modelos Predictivos
              </span>
            </p>
            <p className="text-lg text-gray-500 mb-10 max-w-2xl mx-auto">
              Acercamos la IA a profesionales clínicos, investigadores y estudiantes a través de 
              datasets limpios, visualizaciones interactivas y herramientas accesibles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/datasets" className="btn-primary">
                Explorar Catálogo
              </Link>
              <Link to="/sandbox" className="btn-secondary">
                Probar Sandbox
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Componentes Clave</h2>
            <p className="section-subtitle">
              Una plataforma completa para explorar, analizar y crear modelos predictivos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-clinical-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-clinical-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Catálogo de Datasets</h3>
              <p className="text-gray-600 text-sm">
                Repositorio curado de datasets anonimizados con fichas técnicas, diccionarios de variables y visualizaciones interactivas.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-health-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-health-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sandbox de Modelos</h3>
              <p className="text-gray-600 text-sm">
                Entrena modelos predictivos directamente en el navegador. Sube datos, selecciona algoritmos y visualiza resultados.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-clinical-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-clinical-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Biblioteca de Código</h3>
              <p className="text-gray-600 text-sm">
                Scripts para limpieza, exploración, entrenamiento y evaluación. Compatible con estándares clínicos (FHIR, LOINC, SNOMED CT).
              </p>
            </div>

            {/* Feature 4 */}
            <div className="card text-center">
              <div className="w-16 h-16 bg-health-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-health-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sección de Avances</h3>
              <p className="text-gray-600 text-sm">
                Bitácora científica con análisis preliminares, experimentos, comparaciones de modelos y artículos explicativos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Purpose Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Nuestro Propósito</h2>
            <p className="section-subtitle">
              Tres pilares fundamentales que guían nuestro trabajo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-clinical-blue-500 rounded-xl flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Difusión</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Comunicar avances en análisis predictivo y ciencia de datos aplicados a la salud, 
                haciendo accesible el conocimiento a toda la comunidad científica y clínica.
              </p>
            </div>

            <div className="card">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-health-green-500 rounded-xl flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Educación</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Facilitar la comprensión de conceptos de IA predictiva para profesionales clínicos 
                sin formación técnica, mediante herramientas visuales e interactivas.
              </p>
            </div>

            <div className="card">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-clinical-blue-500 rounded-xl flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Experimentación</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Permitir que cualquier usuario pueda explorar datasets, generar visualizaciones y 
                entrenar modelos simples directamente desde el navegador, sin necesidad de programar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Nuestros Valores</h2>
            <p className="section-subtitle">
              Principios que guían cada aspecto de HealthPredict Lab
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Ciencia Transparente', icon: '🔬' },
              { label: 'Accesibilidad', icon: '♿' },
              { label: 'Ética', icon: '⚖️' },
              { label: 'Profesionalismo', icon: '💼' },
              { label: 'Colaboración', icon: '🤝' },
              { label: 'Innovación', icon: '💡' },
              { label: 'Resultados Reales', icon: '📊' },
              { label: 'Excelencia', icon: '⭐' },
            ].map((value, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="text-4xl mb-3">{value.icon}</div>
                <div className="text-sm font-medium text-gray-700">{value.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-clinical-blue-600 to-health-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">¿Listo para comenzar?</h2>
          <p className="text-xl mb-8 text-blue-50">
            Explora nuestros datasets, experimenta con modelos predictivos y únete a la comunidad 
            de profesionales que están transformando la salud con inteligencia artificial.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/datasets" className="bg-white text-clinical-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 active:scale-95 transition-all duration-200">
              Ver Catálogo
            </Link>
            <Link to="/sandbox" className="bg-clinical-blue-700 text-white border-2 border-white px-8 py-4 rounded-xl font-semibold hover:bg-clinical-blue-800 active:scale-95 transition-all duration-200">
              Probar Sandbox
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

