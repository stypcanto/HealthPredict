// Configuración de la URL del API
// En desarrollo: usa el proxy de Vite (/api)
// En producción: usa la variable de entorno VITE_API_URL o la URL del backend

const getApiUrl = () => {
  // Si hay una variable de entorno definida, úsala
  if (import.meta.env.VITE_API_URL) {
    return import.meta.env.VITE_API_URL
  }
  
  // En desarrollo, usa el proxy de Vite
  if (import.meta.env.DEV) {
    return '/api/chat'
  }
  
  // En producción, intenta detectar automáticamente
  // Si el backend está en el mismo dominio, usa ruta relativa
  // Si no, necesitas configurar VITE_API_URL
  return '/api/chat'
}

export const API_URL = getApiUrl()

