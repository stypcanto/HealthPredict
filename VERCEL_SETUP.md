# 🚀 Configuración Específica para Vercel

## Pasos para Desplegar en Vercel

### 1. Desplegar el Backend Primero

**Opción A: Railway (Recomendado)**
1. Ve a https://railway.app
2. Crea un nuevo proyecto
3. Conecta tu repositorio de GitHub
4. Railway detectará automáticamente `server.js`
5. En Variables, agrega:
   ```
   OPENAI_API_KEY=sk-tu-api-key-aqui
   ```
6. Railway te dará una URL como: `https://tu-proyecto.railway.app`
7. **Copia esta URL completa** - la necesitarás para el frontend

**Opción B: Render**
1. Ve a https://render.com
2. Crea un nuevo "Web Service"
3. Conecta tu repositorio
4. Configura:
   - Build Command: (dejar vacío)
   - Start Command: `node server.js`
5. En Environment, agrega `OPENAI_API_KEY`
6. Render te dará una URL como: `https://tu-proyecto.onrender.com`

### 2. Verificar que el Backend Funciona

Abre en tu navegador:
```
https://tu-backend-url.com/api/health
```

Debe responder:
```json
{"status":"ok","message":"HealthPredict Lab API está funcionando"}
```

### 3. Desplegar el Frontend en Vercel

1. **Ve a https://vercel.com** e inicia sesión
2. **Conecta tu repositorio de GitHub**
3. **Configuración del proyecto:**
   - Framework Preset: **Vite**
   - Root Directory: `./` (raíz del proyecto)
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

4. **⚠️ IMPORTANTE: Agregar Variable de Entorno**
   
   Antes de hacer deploy, ve a **Environment Variables** y agrega:
   
   ```
   Name: VITE_API_URL
   Value: https://tu-backend-url.com/api/chat
   ```
   
   **Ejemplo:**
   ```
   Name: VITE_API_URL
   Value: https://healthpredict-backend.railway.app/api/chat
   ```
   
   ⚠️ **IMPORTANTE**: 
   - La URL debe incluir `/api/chat` al final
   - Debe ser `https://` (no `http://`)
   - No debe terminar con `/`

5. **Selecciona los ambientes:**
   - ✅ Production
   - ✅ Preview
   - ✅ Development (opcional)

6. **Haz clic en "Deploy"**

### 4. Verificar el Despliegue

1. **Abre la consola del navegador** (F12) en tu sitio de Vercel
2. **Ve a la pestaña Console**
3. Deberías ver:
   ```
   🔗 Usando API URL desde variable de entorno: https://tu-backend-url.com/api/chat
   ```

4. **Prueba el chatbot:**
   - Haz clic en el botón flotante
   - Escribe un mensaje
   - En la consola deberías ver:
     ```
     📤 Enviando mensaje a: https://tu-backend-url.com/api/chat
     📥 Respuesta recibida: 200 OK
     ✅ Datos recibidos: {...}
     ```

## Solución de Problemas

### ❌ Error: "Failed to fetch" o "NetworkError"

**Causa**: La URL del backend no está configurada o es incorrecta.

**Solución**:
1. Verifica en Vercel > Settings > Environment Variables que `VITE_API_URL` esté configurada
2. Verifica que la URL sea correcta (debe incluir `/api/chat`)
3. **Reconstruye el proyecto** después de agregar/modificar la variable:
   - Ve a Deployments
   - Haz clic en los tres puntos del último deployment
   - Selecciona "Redeploy"

### ❌ Error: "404 Not Found"

**Causa**: El endpoint del backend no existe o la URL está mal formada.

**Solución**:
1. Verifica que el backend esté corriendo: `https://tu-backend-url.com/api/health`
2. Verifica que `VITE_API_URL` termine en `/api/chat` (no solo `/api`)

### ❌ Error: "CORS policy"

**Causa**: El backend no permite requests desde tu dominio de Vercel.

**Solución**:
1. El `server.js` ya tiene CORS configurado para aceptar todos los orígenes
2. Si necesitas restringirlo, agrega en el backend:
   ```env
   FRONTEND_URL=https://tu-sitio.vercel.app
   ```

### ❌ El chatbot no aparece

**Causa**: Error en el build o en el código.

**Solución**:
1. Revisa los logs de build en Vercel
2. Verifica que no haya errores en la consola del navegador
3. Verifica que el componente `ChatWidget` esté importado en `Layout.jsx`

### ❌ Variables de entorno no se aplican

**Causa**: Vercel necesita reconstruir después de agregar variables.

**Solución**:
1. Después de agregar `VITE_API_URL`, **siempre haz un redeploy**
2. Las variables `VITE_*` se inyectan en tiempo de build, no en runtime
3. Ve a Deployments > Redeploy

## Verificación Rápida

Ejecuta esto en la consola del navegador (F12) en tu sitio de Vercel:

```javascript
console.log('API URL:', window.__API_URL__)
console.log('Environment:', window.__ENV__)
```

Deberías ver:
- `API_URL`: La URL completa de tu backend
- `VITE_API_URL`: La misma URL (si está configurada)

## Checklist Final

- [ ] Backend desplegado y funcionando (verifica `/api/health`)
- [ ] Variable `VITE_API_URL` configurada en Vercel
- [ ] URL incluye `/api/chat` al final
- [ ] URL usa `https://` (no `http://`)
- [ ] Proyecto reconstruido después de agregar la variable
- [ ] Consola del navegador muestra la URL correcta
- [ ] El chatbot responde correctamente

## Soporte

Si después de seguir estos pasos el chatbot aún no funciona:

1. Abre la consola del navegador (F12)
2. Copia todos los mensajes de error
3. Verifica que el backend responda en `/api/health`
4. Verifica que `VITE_API_URL` esté correctamente configurada en Vercel

