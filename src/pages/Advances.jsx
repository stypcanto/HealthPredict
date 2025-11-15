const Advances = () => {
  const posts = [
    {
      id: 1,
      title: 'Análisis Preliminar: Predicción de Ausentismo en Citas',
      date: '15 de Enero, 2025',
      category: 'Análisis',
      excerpt: 'Primeros resultados del análisis exploratorio del dataset de ausentismo. Identificamos patrones interesantes relacionados con la distancia al centro médico y las condiciones climáticas.',
      tags: ['Ausentismo', 'Análisis Exploratorio', 'Visualización'],
      readTime: '5 min',
    },
    {
      id: 2,
      title: 'Comparación de Modelos: Random Forest vs XGBoost',
      date: '10 de Enero, 2025',
      category: 'Experimento',
      excerpt: 'Evaluación comparativa de dos algoritmos de ensemble learning en el dataset de riesgo de anemia infantil. Resultados y conclusiones.',
      tags: ['Machine Learning', 'Comparación', 'Modelos'],
      readTime: '8 min',
    },
    {
      id: 3,
      title: 'Mejoras en el Dataset 001: Nuevas Variables',
      date: '5 de Enero, 2025',
      category: 'Actualización',
      excerpt: 'Hemos añadido nuevas variables al dataset de ausentismo, incluyendo datos de recordatorios enviados y nivel de satisfacción previo.',
      tags: ['Dataset', 'Actualización', 'Variables'],
      readTime: '3 min',
    },
    {
      id: 4,
      title: 'Guía: Interpretación de Curvas ROC en Contexto Clínico',
      date: '28 de Diciembre, 2024',
      category: 'Artículo',
      excerpt: 'Una guía práctica para profesionales clínicos sobre cómo interpretar curvas ROC y métricas de evaluación de modelos predictivos.',
      tags: ['Educación', 'ROC', 'Métricas'],
      readTime: '12 min',
    },
    {
      id: 5,
      title: 'Video: Introducción a HealthPredict Lab',
      date: '20 de Diciembre, 2024',
      category: 'Video',
      excerpt: 'Video corto de divulgación explicando la plataforma, sus objetivos y cómo comenzar a usarla.',
      tags: ['Video', 'Divulgación', 'Tutorial'],
      readTime: '4 min',
    },
    {
      id: 6,
      title: 'Ética en el Uso de Datos Clínicos: Nuestro Compromiso',
      date: '15 de Diciembre, 2024',
      category: 'Artículo',
      excerpt: 'Reflexión sobre los principios éticos que guían nuestro trabajo y las medidas que implementamos para proteger la privacidad.',
      tags: ['Ética', 'Privacidad', 'Datos'],
      readTime: '7 min',
    },
  ]

  const categories = ['Todos', 'Análisis', 'Experimento', 'Actualización', 'Artículo', 'Video']

  return (
    <div className="w-full py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="section-title">Sección de Avances</h1>
          <p className="section-subtitle">
            Bitácora científica con análisis preliminares, experimentos, comparaciones de modelos, mejoras en datasets, 
            artículos explicativos y videos de divulgación.
          </p>
        </div>

        {/* Categories Filter */}
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                category === 'Todos'
                  ? 'bg-clinical-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <article key={post.id} className="card group hover:shadow-large">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-clinical-blue-600 bg-clinical-blue-50 px-2 py-1 rounded">
                  {post.category}
                </span>
                <span className="text-xs text-gray-500">{post.readTime}</span>
              </div>
              
              <h2 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-clinical-blue-600 transition-colors">
                {post.title}
              </h2>
              
              <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                {post.excerpt}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                <span className="text-xs text-gray-500">{post.date}</span>
                <button className="text-clinical-blue-600 font-medium text-sm hover:text-clinical-blue-700 flex items-center">
                  Leer más
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 card bg-gradient-to-br from-clinical-blue-600 to-health-green-600 text-white">
          <div className="max-w-2xl mx-auto text-center py-12">
            <h2 className="text-3xl font-bold mb-4">Mantente Actualizado</h2>
            <p className="text-blue-50 mb-8">
              Recibe notificaciones sobre nuevos análisis, experimentos y actualizaciones de la plataforma.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="tu@email.com"
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-clinical-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 active:scale-95 transition-all duration-200">
                Suscribirse
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Advances

