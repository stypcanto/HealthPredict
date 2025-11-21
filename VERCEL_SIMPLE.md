# 🚀 Despliegue Simple en Vercel (Sin Backend Separado)

Esta guía te muestra cómo desplegar HealthPredict Lab en Vercel **sin necesidad de un backend separado**. Todo funciona directamente desde Vercel usando Serverless Functions.

## ✅ Ventajas de esta Solución

- ✅ **Todo en un solo lugar**: Frontend y backend en Vercel
- ✅ **Sin servidores separados**: No necesitas Railway, Render, etc.
- ✅ **Despliegue automático**: Se despliega todo junto
- ✅ **Gratis**: Vercel tiene un plan gratuito generoso
- ✅ **Escalable**: Serverless Functions escalan automáticamente

## 📋 Pasos para Desplegar

### 1. Preparar el Proyecto

El proyecto ya está configurado con:
- ✅ Serverless Function en `api/chat.js`
- ✅ Configuración de Vercel en `vercel.json`
- ✅ Frontend que usa `/api/chat`

### 2. Desplegar en Vercel

1. **Ve a https://vercel.com** e inicia sesión con GitHub

2. **Conecta tu repositorio:**
   - Haz clic en "Add New Project"
   - Selecciona tu repositorio `HealthPredict`
   - Haz clic en "Import"

3. **Configuración del proyecto:**
   - Framework Preset: **Vite** (debería detectarse automáticamente)
   - Root Directory: `./` (raíz del proyecto)
   - Build Command: `npm run build` (ya configurado)
   - Output Directory: `dist` (ya configurado)
   - Install Command: `npm install` (ya configurado)

4. **⚠️ IMPORTANTE: Agregar Variable de Entorno**
   
   Antes de hacer deploy, ve a **Environment Variables** y agrega:
   
   ```
   Name: OPENAI_API_KEY
   Value: sk-tu-api-key-aqui
   ```
   
   **Ejemplo:**
   ```
   Name: OPENAI_API_KEY
   Value: sk-proj-tu-api-key-aqui
   ```
   
   ⚠️ **IMPORTANTE**: Reemplaza `sk-proj-tu-api-key-aqui` con tu API key real de OpenAI.
   
   ⚠️ **IMPORTANTE**: 
   - Selecciona los ambientes: ✅ Production, ✅ Preview, ✅ Development
   - Esta es la única variable que necesitas configurar
   - **NO necesitas** `VITE_API_URL` (ya no es necesaria)

5. **Haz clic en "Deploy"**

### 3. Verificar el Despliegue

1. **Espera a que termine el build** (puede tomar 1-2 minutos)

2. **Abre tu sitio** (Vercel te dará una URL como `https://healthpredict-lab.vercel.app`)

3. **Prueba el chatbot:**
   - Haz clic en el botón flotante en la esquina inferior derecha
   - Escribe un mensaje
   - Debería responder correctamente

4. **Verifica en la consola del navegador (F12):**
   - Deberías ver: `🔗 Modo desarrollo: usando proxy Vite /api/chat` o similar
   - Al enviar un mensaje: `📤 Enviando mensaje a: /api/chat`
   - Si hay errores, aparecerán en la consola

## 🔧 Cómo Funciona

1. **Frontend (React)**: Se despliega como sitio estático en Vercel
2. **Serverless Function**: `api/chat.js` se convierte automáticamente en una función serverless
3. **Rutas**: Vercel maneja automáticamente:
   - `/api/chat` → Ejecuta la función serverless
   - Cualquier otra ruta → Sirve el frontend React

## 🐛 Solución de Problemas

### ❌ Error: "OpenAI API key no configurada"

**Causa**: La variable `OPENAI_API_KEY` no está configurada en Vercel.

**Solución**:
1. Ve a Vercel > Tu Proyecto > Settings > Environment Variables
2. Agrega `OPENAI_API_KEY` con tu API key de OpenAI
3. Selecciona todos los ambientes (Production, Preview, Development)
4. **Haz un Redeploy** después de agregar la variable

### ❌ Error: "Failed to fetch" o "NetworkError"

**Causa**: La función serverless no está funcionando correctamente.

**Solución**:
1. Verifica los logs en Vercel > Deployments > [Último deployment] > Functions
2. Verifica que `api/chat.js` esté en la carpeta `api/` en la raíz del proyecto
3. Verifica que `vercel.json` esté configurado correctamente

### ❌ El chatbot no aparece

**Causa**: Error en el build del frontend.

**Solución**:
1. Revisa los logs de build en Vercel
2. Verifica que no haya errores en la consola del navegador
3. Verifica que el componente `ChatWidget` esté importado en `Layout.jsx`

### ❌ La función serverless no se ejecuta

**Causa**: Problema con la estructura de archivos o configuración.

**Solución**:
1. Verifica que `api/chat.js` esté en la raíz del proyecto (no en `src/api/`)
2. Verifica que `vercel.json` esté en la raíz del proyecto
3. Verifica que las dependencias estén instaladas (`openai` debe estar en `package.json`)

## 📝 Checklist Final

- [ ] Repositorio conectado a Vercel
- [ ] Variable `OPENAI_API_KEY` configurada en Vercel
- [ ] Variable configurada para Production, Preview y Development
- [ ] Proyecto desplegado exitosamente
- [ ] El chatbot aparece en la esquina inferior derecha
- [ ] El chatbot responde correctamente a los mensajes

## 🎉 ¡Listo!

Una vez completados estos pasos, tu sitio estará completamente funcional en Vercel sin necesidad de un backend separado. El chatbot funcionará automáticamente usando las Serverless Functions de Vercel.

## 💡 Notas Adicionales

- **Costo**: Las Serverless Functions de Vercel tienen un plan gratuito generoso (100GB-horas/mes)
- **Rendimiento**: Las funciones se ejecutan bajo demanda, así que solo pagas por lo que usas
- **Escalabilidad**: Vercel maneja automáticamente el escalado según la demanda
- **Logs**: Puedes ver los logs de las funciones en Vercel > Deployments > Functions

