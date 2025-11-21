# HealthPredict Lab

Laboratorio digital orientado a la exploración, análisis y uso de datos clínicos anonimizados para crear modelos predictivos en el ámbito de la salud.

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Configurar API Key de OpenAI (crea un archivo .env en la raíz)
echo "OPENAI_API_KEY=tu_api_key_aqui" > .env

# Iniciar servidor de desarrollo (frontend + backend)
npm run dev:all

# O iniciar por separado:
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
npm run dev:server
```

## 🤖 Configuración del Chatbot

Para usar el chatbot de OpenAI:

1. **Obtén tu API Key de OpenAI:**
   - Ve a https://platform.openai.com/api-keys
   - Crea una nueva API key

2. **Crea un archivo `.env` en la raíz del proyecto:**
   ```env
   OPENAI_API_KEY=sk-tu-api-key-aqui
   PORT=3001
   ```

3. **Inicia el servidor backend:**
   ```bash
   npm run dev:server
   ```

4. **En otra terminal, inicia el frontend:**
   ```bash
   npm run dev
   ```

5. **El chatbot aparecerá como un widget flotante** en la esquina inferior derecha de todas las páginas

## 📁 Estructura del Proyecto

```
src/
├── components/     # Componentes reutilizables
├── pages/         # Páginas principales
├── assets/        # Imágenes y recursos
├── styles/        # Estilos globales
└── utils/         # Utilidades y helpers
```

## 🎨 Tecnologías

- React 18
- Vite
- Tailwind CSS
- React Router
- Chart.js
- Express.js (Backend)
- OpenAI API (Chatbot)

## 🚀 Despliegue en Producción

### Opción 1: Vercel (Recomendado - Todo en uno) ⭐

**La forma más simple**: Despliega todo en Vercel sin necesidad de backend separado.

1. Conecta tu repositorio a Vercel
2. Agrega la variable de entorno `OPENAI_API_KEY` en Vercel
3. ¡Listo! Vercel maneja automáticamente el frontend y las funciones serverless

📖 **Guía completa:** Ver [VERCEL_SIMPLE.md](./VERCEL_SIMPLE.md)

### Opción 2: Backend Separado

Si prefieres usar un backend separado:

1. **Desplegar el Backend** (servidor Express):
   - Railway, Render, Heroku, o cualquier servicio Node.js
   - Configura la variable de entorno `OPENAI_API_KEY`
   - Obtén la URL de tu backend (ej: `https://tu-backend.railway.app`)

2. **Desplegar el Frontend** (React):
   - Netlify, Vercel, GitHub Pages, etc.
   - Configura la variable de entorno `VITE_API_URL` con la URL completa de tu backend
   - Ejemplo: `VITE_API_URL=https://tu-backend.railway.app/api/chat`

📖 **Guía completa de despliegue:** Ver [DEPLOY.md](./DEPLOY.md)

## 📝 Licencia

Este proyecto es parte de HealthPredict Lab.

