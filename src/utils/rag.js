// Base de conocimiento de HealthPredict Lab para RAG
export const knowledgeBase = [
  {
    id: 'about',
    title: 'Sobre HealthPredict Lab',
    content: `HealthPredict Lab es un laboratorio digital orientado a la exploración, análisis y uso de datos clínicos anonimizados para crear modelos predictivos en el ámbito de la salud. 

El objetivo es acercar la inteligencia artificial a profesionales clínicos, investigadores y estudiantes, a través de datasets limpios, visualizaciones interactivas, ejemplos de modelos, y herramientas simples para experimentar sin necesidad de programar.

La plataforma es un espacio de ciencia aplicada donde se unen: datos bien estructurados, herramientas de análisis accesibles, modelos predictivos validados, documentación clara, y un diseño visual moderno y profesional.`,
    keywords: ['healthpredict', 'lab', 'plataforma', 'objetivo', 'qué es', 'misión'],
  },
  {
    id: 'datasets',
    title: 'Catálogo de Datasets',
    content: `El catálogo incluye datasets anonimizados y sintéticos con fichas técnicas completas, diccionarios de variables, visualizaciones interactivas, ejemplos de modelos predictivos, código descargable, y archivos en formato CSV, JSON y Parquet.

Dataset 001 - Predicción de Ausentismo en Citas: Dataset sintético para predecir la probabilidad de ausentismo en citas médicas basado en factores demográficos, históricos y contextuales. Incluye variables como edad, sexo, distrito, especialidad, historial de citas, comorbilidades simuladas, clima, distancia al centro médico, y recordatorios enviados.

Dataset 002 - Riesgo de Anemia Infantil: Dataset sintético para identificar factores de riesgo de anemia en población infantil, incluyendo variables nutricionales y socioeconómicas como edad, peso, talla, hemoglobina, suplementación, historial prenatal, y nivel socioeconómico simulado.`,
    keywords: ['datasets', 'catálogo', 'dataset 001', 'dataset 002', 'ausentismo', 'anemia', 'datos'],
  },
  {
    id: 'sandbox',
    title: 'Sandbox de Modelos Predictivos',
    content: `El Sandbox permite entrenar modelos de machine learning directamente en el navegador. Los usuarios pueden subir un CSV, seleccionar un algoritmo (Regresión Logística, Random Forest, XGBoost, Red Neuronal), entrenar modelos, y visualizar métricas como precisión, recall, F1-score, AUC-ROC, y matrices de confusión.

El proceso es simple: 1) Subir datos CSV, 2) Seleccionar algoritmo, 3) Entrenar modelo, 4) Ver resultados y métricas. Todo funciona sin necesidad de programar.`,
    keywords: ['sandbox', 'modelos', 'entrenar', 'algoritmo', 'machine learning', 'predicción'],
  },
  {
    id: 'library',
    title: 'Biblioteca de Código',
    content: `La biblioteca incluye scripts Python organizados en categorías: Limpieza de Datos (eliminación de valores faltantes, normalización, detección de outliers), Exploración de Datos (análisis descriptivo, visualizaciones, correlaciones), Entrenamiento de Modelos (pipelines completos, validación cruzada, optimización de hiperparámetros), Evaluación (métricas de clasificación, curvas ROC, matrices de confusión), Exportación (serialización de modelos, reportes), y Estándares Clínicos (conversión FHIR, mapeo LOINC, integración SNOMED CT).

Todos los scripts incluyen código documentado, ejemplos de uso, y son compatibles con estándares clínicos.`,
    keywords: ['biblioteca', 'código', 'scripts', 'python', 'limpieza', 'exploración', 'modelos'],
  },
  {
    id: 'advances',
    title: 'Sección de Avances',
    content: `La sección de avances es una bitácora científica que publica análisis preliminares, experimentos, comparaciones de modelos, mejoras en datasets, artículos explicativos, y videos cortos de divulgación. Incluye categorías como Análisis, Experimentos, Actualizaciones, Artículos, y Videos.`,
    keywords: ['avances', 'bitácora', 'análisis', 'experimentos', 'artículos', 'investigación'],
  },
  {
    id: 'purpose',
    title: 'Propósito del Proyecto',
    content: `HealthPredict Lab tiene tres propósitos principales: Difusión (comunicar avances en análisis predictivo y ciencia de datos aplicados a la salud), Educación (facilitar la comprensión de conceptos de IA predictiva para profesionales clínicos sin formación técnica), y Experimentación (permitir que cualquier usuario pueda explorar datasets, generar visualizaciones y entrenar modelos directamente desde el navegador).`,
    keywords: ['propósito', 'difusión', 'educación', 'experimentación', 'objetivos'],
  },
  {
    id: 'values',
    title: 'Valores',
    content: `HealthPredict Lab se guía por valores de ciencia transparente, accesibilidad, ética, profesionalismo, colaboración, innovación aplicada, y resultados reales.`,
    keywords: ['valores', 'ética', 'transparencia', 'profesionalismo', 'colaboración'],
  },
]

// Función simple de búsqueda semántica (simplificada)
export function searchKnowledgeBase(query) {
  const queryLower = query.toLowerCase()
  const results = []
  
  knowledgeBase.forEach((item) => {
    let score = 0
    
    // Buscar en keywords
    item.keywords.forEach((keyword) => {
      if (queryLower.includes(keyword.toLowerCase())) {
        score += 2
      }
    })
    
    // Buscar en título
    if (item.title.toLowerCase().includes(queryLower)) {
      score += 3
    }
    
    // Buscar en contenido
    const contentLower = item.content.toLowerCase()
    const queryWords = queryLower.split(' ')
    queryWords.forEach((word) => {
      if (word.length > 3 && contentLower.includes(word)) {
        score += 1
      }
    })
    
    if (score > 0) {
      results.push({ ...item, score })
    }
  })
  
  // Ordenar por score y devolver los top 3
  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((item) => ({
      title: item.title,
      content: item.content,
    }))
}

// Función para construir contexto RAG
export function buildRAGContext(query) {
  const relevantDocs = searchKnowledgeBase(query)
  
  if (relevantDocs.length === 0) {
    return null
  }
  
  let context = 'INFORMACIÓN RELEVANTE DE HEALTHPREDICT LAB:\n\n'
  
  relevantDocs.forEach((doc, index) => {
    context += `${index + 1}. ${doc.title}\n${doc.content}\n\n`
  })
  
  return context
}

