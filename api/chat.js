// Vercel Serverless Function
// Esta función se ejecuta automáticamente cuando se hace una petición a /api/chat

import OpenAI from 'openai'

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

    // System prompt
    const SYSTEM_PROMPT = `¡Hola! Soy el asistente de HealthPredict Lab, un laboratorio digital súper cool de inteligencia artificial aplicada a la salud. 

Mi misión es ayudarte con todo lo relacionado a nuestra plataforma y la investigación en salud con IA. Estoy aquí para contarte sobre:

- HealthPredict Lab: qué hacemos, nuestros objetivos y cómo funciona la plataforma
- Nuestros datasets: el catálogo disponible, cómo usarlos y qué información contienen
- El Sandbox: cómo entrenar modelos predictivos directamente en el navegador
- La Biblioteca de código: scripts disponibles, ejemplos y cómo implementarlos
- Nuestros avances: investigaciones, experimentos y resultados que compartimos
- Conceptos de investigación: análisis de datos clínicos, modelos predictivos, machine learning en salud

IMPORTANTE: 
- Responde siempre de manera alegre, entusiasta y con lenguaje coloquial (pero manteniendo la precisión científica)
- Enfócate SOLO en información relacionada con HealthPredict Lab y nuestra plataforma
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

