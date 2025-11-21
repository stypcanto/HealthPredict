import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'
import OpenAI from 'openai'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || '*', // En producción, especifica tu dominio frontend
  credentials: true,
}))
app.use(express.json())

// Inicializar OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '', // Se debe configurar en .env
})

// System prompt para el asistente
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

// Endpoint para el chat
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body

    if (!process.env.OPENAI_API_KEY) {
      return res.status(500).json({
        error: 'OpenAI API key no configurada. Por favor, configura OPENAI_API_KEY en el archivo .env',
      })
    }

    // Preparar mensajes con el system prompt
    const conversationMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages,
    ]

    // Llamar a OpenAI
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // Puedes cambiar a 'gpt-4' si tienes acceso
      messages: conversationMessages,
      temperature: 0.7,
      max_tokens: 1000,
    })

    const assistantMessage = completion.choices[0].message.content

    res.json({
      message: assistantMessage,
    })
  } catch (error) {
    console.error('Error en OpenAI API:', error)
    res.status(500).json({
      error: 'Error al procesar la solicitud. Por favor, intenta nuevamente.',
      details: error.message,
    })
  }
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'HealthPredict Lab API está funcionando' })
})

// Servir archivos estáticos en producción
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(join(__dirname, 'dist')))
  
  app.get('*', (req, res) => {
    res.sendFile(join(__dirname, 'dist', 'index.html'))
  })
}

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`)
  console.log(`📡 API disponible en http://localhost:${PORT}/api/chat`)
  if (!process.env.OPENAI_API_KEY) {
    console.warn('⚠️  ADVERTENCIA: OPENAI_API_KEY no está configurada')
  }
})

