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

5. **Accede al chat en:** http://localhost:5173/chat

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

## 📝 Licencia

Este proyecto es parte de HealthPredict Lab.

