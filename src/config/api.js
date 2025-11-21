// Configuración de la URL del API
// Usa Vercel Serverless Functions (api/chat.js) que se despliega automáticamente con el frontend

const getApiUrl = () => {
  // Siempre usa la ruta relativa /api/chat
  // En desarrollo: Vite proxy redirige a localhost:3001 (si hay servidor local)
  // En producción: Vercel Serverless Function maneja /api/chat automáticamente
  return '/api/chat'
}

export const API_URL = getApiUrl()

// Exportar para debug
if (typeof window !== 'undefined') {
  window.__API_URL__ = API_URL
  window.__ENV__ = {
    MODE: import.meta.env.MODE,
    DEV: import.meta.env.DEV,
    PROD: import.meta.env.PROD,
  }
}

