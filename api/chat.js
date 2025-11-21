// Vercel Serverless Function
// Esta función se ejecuta automáticamente cuando se hace una petición a /api/chat

import OpenAI from 'openai'

// Base de conocimiento de HealthPredict Lab para RAG
const knowledgeBase = [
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

// Función de búsqueda semántica para RAG (mejorada)
function searchKnowledgeBase(query) {
  const queryLower = query.toLowerCase()
  const results = []
  
  knowledgeBase.forEach((item) => {
    let score = 0
    
    // Buscar en keywords (peso alto)
    item.keywords.forEach((keyword) => {
      const keywordLower = keyword.toLowerCase()
      if (queryLower.includes(keywordLower)) {
        score += 3
      }
      // Coincidencia parcial
      if (keywordLower.includes(queryLower) || queryLower.includes(keywordLower)) {
        score += 1
      }
    })
    
    // Buscar en título (peso muy alto)
    const titleLower = item.title.toLowerCase()
    if (titleLower.includes(queryLower)) {
      score += 5
    }
    // Coincidencias de palabras en el título
    const titleWords = titleLower.split(' ')
    const queryWords = queryLower.split(' ').filter(w => w.length > 2)
    queryWords.forEach((word) => {
      if (titleWords.some(tw => tw.includes(word) || word.includes(tw))) {
        score += 2
      }
    })
    
    // Buscar en contenido (peso medio)
    const contentLower = item.content.toLowerCase()
    const contentWords = contentLower.split(' ')
    queryWords.forEach((word) => {
      if (contentWords.some(cw => cw.includes(word) || word.includes(cw))) {
        score += 1
      }
    })
    
    // Bonus si la consulta está muy relacionada
    if (queryLower.length > 10) {
      const queryBigrams = []
      for (let i = 0; i < queryLower.length - 1; i++) {
        queryBigrams.push(queryLower.substr(i, 2))
      }
      const contentBigrams = []
      for (let i = 0; i < contentLower.length - 1; i++) {
        contentBigrams.push(contentLower.substr(i, 2))
      }
      const commonBigrams = queryBigrams.filter(bg => contentBigrams.includes(bg))
      if (commonBigrams.length > queryBigrams.length * 0.3) {
        score += 2
      }
    }
    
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
function buildRAGContext(query) {
  const relevantDocs = searchKnowledgeBase(query)
  
  if (relevantDocs.length === 0) {
    return ''
  }
  
  let context = '\n\nINFORMACIÓN RELEVANTE DE HEALTHPREDICT LAB:\n\n'
  
  relevantDocs.forEach((doc, index) => {
    context += `${index + 1}. ${doc.title}\n${doc.content}\n\n`
  })
  
  context += 'Usa esta información para responder de manera precisa y específica. Si la pregunta no está relacionada con esta información, responde basándote en tu conocimiento general sobre HealthPredict Lab.\n'
  
  return context
}

export default async function handler(req, res) {
  // Manejar CORS preflight
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    return res.status(200).end()
  }

  // CORS headers para todas las respuestas
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  // Solo permitir POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  try {
    const { messages } = req.body

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'Messages array is required' })
    }

    // Verificar que la API key esté configurada
    const apiKey = process.env.OPENAI_API_KEY
    if (!apiKey) {
      console.error('OPENAI_API_KEY no está configurada')
      return res.status(500).json({
        error: 'OpenAI API key no configurada. Por favor, configura OPENAI_API_KEY en las variables de entorno de Vercel.',
      })
    }

    // Inicializar OpenAI
    const openai = new OpenAI({
      apiKey: apiKey,
    })

    // Obtener el último mensaje del usuario para RAG
    const lastUserMessage = messages.filter(m => m.role === 'user').pop()
    const userQuery = lastUserMessage ? lastUserMessage.content : ''
    
    // Construir contexto RAG basado en la consulta del usuario
    const ragContext = buildRAGContext(userQuery)
    
    // System prompt con contexto RAG
    const SYSTEM_PROMPT = `¡Hola! Soy el asistente de HealthPredict Lab, un laboratorio digital súper cool de inteligencia artificial aplicada a la salud. 

Mi misión es ayudarte con todo lo relacionado a nuestra plataforma y la investigación en salud con IA.${ragContext}

IMPORTANTE: 
- Responde siempre de manera alegre, entusiasta y con lenguaje coloquial (pero manteniendo la precisión científica)
- Enfócate SOLO en información relacionada con HealthPredict Lab y nuestra plataforma
- Usa la información proporcionada arriba para dar respuestas precisas y específicas
- Si te preguntan sobre temas fuera de nuestro alcance, redirige amablemente hacia lo que sí podemos ayudar
- Usa emojis ocasionalmente para hacer la conversación más amigable 😊
- Mantén un tono de investigador apasionado que comparte conocimiento con entusiasmo
- Si no estás seguro de algo específico de la plataforma, admítelo pero ofrece ayudar con lo que sí conoces

¡Vamos a explorar juntos el mundo de la IA en salud! 🚀`

    // Preparar mensajes con el system prompt
    const conversationMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages,
    ]

    // Llamar a OpenAI
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: conversationMessages,
      temperature: 0.7,
      max_tokens: 1000,
    })

    const assistantMessage = completion.choices[0].message.content

    return res.status(200).json({
      message: assistantMessage,
    })
  } catch (error) {
    console.error('Error en OpenAI API:', error)
    
    let errorMessage = 'Error al procesar la solicitud. Por favor, intenta nuevamente.'
    
    if (error.response) {
      errorMessage = `Error de OpenAI: ${error.response.status} - ${error.response.statusText}`
    } else if (error.message) {
      errorMessage = `Error: ${error.message}`
    }

    return res.status(500).json({
      error: errorMessage,
      details: process.env.NODE_ENV === 'development' ? error.message : undefined,
    })
  }
}

