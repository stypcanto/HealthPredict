# 🚀 Guía de Despliegue - HealthPredict Lab

## Despliegue del Backend (Servidor Express)

El backend necesita estar desplegado en un servicio que soporte Node.js. Opciones recomendadas:

### Opción 1: Railway (Recomendado)
1. Ve a https://railway.app
2. Crea un nuevo proyecto
3. Conecta tu repositorio de GitHub
4. Railway detectará automáticamente el `server.js`
5. Agrega la variable de entorno `OPENAI_API_KEY` en la configuración
6. Railway te dará una URL como: `https://tu-proyecto.railway.app`

### Opción 2: Render
1. Ve a https://render.com
2. Crea un nuevo "Web Service"
3. Conecta tu repositorio
4. Configura:
   - Build Command: (dejar vacío o `npm install`)
   - Start Command: `node server.js`
5. Agrega la variable de entorno `OPENAI_API_KEY`
6. Render te dará una URL como: `https://tu-proyecto.onrender.com`

### Opción 3: Heroku
1. Ve a https://heroku.com
2. Crea una nueva app
3. Conecta el repositorio
4. En Settings, agrega la variable `OPENAI_API_KEY`
5. En Deploy, despliega desde GitHub

## Despliegue del Frontend

### Opción 1: Netlify (Recomendado)
1. Ve a https://netlify.com
2. Conecta tu repositorio de GitHub
3. Configuración de build:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. **IMPORTANTE**: Agrega una variable de entorno:
   - Key: `VITE_API_URL`
   - Value: `https://tu-backend-url.com/api/chat` (la URL de tu backend desplegado)
5. Despliega

### Opción 2: Vercel
📖 **Guía completa y detallada:** Ver [VERCEL_SETUP.md](./VERCEL_SETUP.md)

**Resumen rápido:**
1. Ve a https://vercel.com
2. Conecta tu repositorio
3. Configuración:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. **⚠️ IMPORTANTE:** Agrega variable de entorno `VITE_API_URL` con la URL completa de tu backend (ej: `https://tu-backend.railway.app/api/chat`)
5. **⚠️ IMPORTANTE:** Después de agregar la variable, haz un **Redeploy** (las variables VITE_* se inyectan en tiempo de build)
6. Despliega

### Opción 3: GitHub Pages
1. En tu repositorio, ve a Settings > Pages
2. Configura el build con GitHub Actions
3. Crea un workflow que construya y despliegue
4. Agrega `VITE_API_URL` como secret del repositorio

## Configuración de Variables de Entorno

### Backend (.env en el servidor)
```env
OPENAI_API_KEY=sk-tu-api-key-aqui
PORT=3001
NODE_ENV=production
```

### Frontend (Variables de entorno en la plataforma de despliegue)
```env
VITE_API_URL=https://tu-backend-url.com/api/chat
```

## Verificación Post-Despliegue

1. **Backend**: Verifica que el endpoint funcione:
   ```bash
   curl https://tu-backend-url.com/api/health
   ```
   Debe responder: `{"status":"ok","message":"HealthPredict Lab API está funcionando"}`

2. **Frontend**: Abre tu sitio y prueba el chatbot
   - El botón flotante debe aparecer
   - Al hacer clic, debe abrir el chat
   - Al enviar un mensaje, debe conectarse al backend

## Solución de Problemas

### El chatbot no funciona en producción

1. **Verifica la URL del backend**:
   - Abre la consola del navegador (F12)
   - Busca errores de red
   - Verifica que la URL del API sea correcta

2. **Verifica CORS**:
   - El backend debe tener CORS habilitado (ya está configurado en `server.js`)
   - Verifica que el backend acepte requests desde tu dominio frontend

3. **Verifica variables de entorno**:
   - Backend: `OPENAI_API_KEY` debe estar configurada
   - Frontend: `VITE_API_URL` debe apuntar al backend correcto

4. **Verifica que el backend esté corriendo**:
   - Haz una petición a `/api/health`
   - Debe responder con status 200

## Despliegue Todo-en-Uno (Mismo Servidor)

Si quieres desplegar frontend y backend en el mismo servidor:

1. El `server.js` ya está configurado para servir archivos estáticos en producción
2. Después de hacer `npm run build`, el servidor servirá el frontend desde `/dist`
3. Solo necesitas desplegar el backend y configurar:
   - `NODE_ENV=production`
   - `OPENAI_API_KEY=tu-key`
4. No necesitas configurar `VITE_API_URL` porque usará rutas relativas

