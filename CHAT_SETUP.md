# 🤖 Configuración del Chatbot de OpenAI

## Pasos para configurar el chatbot

### 1. Obtener API Key de OpenAI

1. Ve a https://platform.openai.com/api-keys
2. Inicia sesión o crea una cuenta
3. Haz clic en "Create new secret key"
4. Copia la API key (comienza con `sk-`)

### 2. Configurar el archivo .env

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
OPENAI_API_KEY=sk-tu-api-key-aqui
PORT=3001
```

**⚠️ IMPORTANTE:** 
- Nunca subas el archivo `.env` a Git
- El archivo `.env` ya está en `.gitignore`
- Reemplaza `sk-tu-api-key-aqui` con tu API key real

### 3. Iniciar el servidor

Tienes dos opciones:

#### Opción A: Iniciar todo junto (recomendado)
```bash
npm run dev:all
```

#### Opción B: Iniciar por separado

**Terminal 1 - Backend:**
```bash
npm run dev:server
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### 4. Acceder al chat

Una vez que ambos servidores estén corriendo:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3001/api/chat
- Chat: http://localhost:5173/chat

## Verificación

Para verificar que todo funciona:

1. Abre http://localhost:5173/chat
2. Escribe un mensaje como: "¿Qué es HealthPredict Lab?"
3. Deberías recibir una respuesta del asistente

## Solución de problemas

### Error: "OpenAI API key no configurada"
- Verifica que el archivo `.env` existe en la raíz del proyecto
- Verifica que `OPENAI_API_KEY` está configurada correctamente
- Reinicia el servidor backend después de crear/modificar `.env`

### Error: "No se pudo conectar con el servidor"
- Verifica que el servidor backend esté corriendo en el puerto 3001
- Verifica que no haya errores en la terminal del servidor
- Asegúrate de que el proxy en `vite.config.js` esté configurado correctamente

### Error: "Rate limit exceeded"
- Has excedido el límite de uso de tu API key
- Verifica tu uso en https://platform.openai.com/usage
- Considera actualizar tu plan de OpenAI

## Modelos disponibles

Por defecto, el chatbot usa `gpt-4o-mini` (más económico). Puedes cambiarlo en `server.js`:

```javascript
model: 'gpt-4o-mini', // Cambia a 'gpt-4' para mejor calidad
```

## Personalización

Puedes personalizar el comportamiento del chatbot editando el `SYSTEM_PROMPT` en `server.js`.

