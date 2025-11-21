# 🔍 Implementación de RAG (Retrieval-Augmented Generation)

## ¿Qué es RAG?

RAG (Retrieval-Augmented Generation) es una técnica que mejora las respuestas del chatbot al:
1. **Buscar** información relevante en una base de conocimiento
2. **Incluir** esa información en el contexto del prompt
3. **Generar** respuestas más precisas y contextualizadas

## Cómo Funciona en HealthPredict Lab

### 1. Base de Conocimiento

La base de conocimiento está definida en `api/chat.js` e incluye información sobre:
- HealthPredict Lab (qué es, objetivos)
- Catálogo de Datasets
- Sandbox de Modelos
- Biblioteca de Código
- Sección de Avances
- Propósito y Valores

### 2. Proceso de Búsqueda

Cuando un usuario hace una pregunta:
1. Se extrae la consulta del último mensaje del usuario
2. Se busca en la base de conocimiento usando keywords y coincidencias de texto
3. Se seleccionan los 3 documentos más relevantes
4. Se incluyen en el contexto del prompt del sistema

### 3. Generación Mejorada

El modelo de OpenAI recibe:
- El prompt del sistema con el contexto RAG
- El historial de conversación
- Genera una respuesta basada en la información específica de HealthPredict Lab

## Ventajas

✅ **Respuestas más precisas**: Basadas en información real de la plataforma
✅ **Menos alucinaciones**: El modelo tiene contexto específico
✅ **Información actualizada**: Fácil de actualizar la base de conocimiento
✅ **Específico del dominio**: Solo responde sobre HealthPredict Lab

## Cómo Agregar Más Información

Para agregar más contenido a la base de conocimiento, edita el array `knowledgeBase` en `api/chat.js`:

```javascript
{
  id: 'nuevo-tema',
  title: 'Título del Tema',
  content: `Contenido detallado sobre el tema...`,
  keywords: ['palabra1', 'palabra2', 'palabra3'],
}
```

## Mejoras Futuras

### 1. Embeddings de OpenAI (Recomendado)

Para una búsqueda más precisa, se puede usar embeddings:

```javascript
// Generar embeddings para cada documento
const embeddings = await openai.embeddings.create({
  model: 'text-embedding-3-small',
  input: knowledgeBase.map(doc => doc.content)
})

// Buscar usando similitud de coseno
```

### 2. Base de Datos Vectorial

Usar servicios como:
- Pinecone
- Weaviate
- Qdrant
- Supabase Vector

### 3. Fuentes Externas

Conectar con:
- Documentación en Markdown
- Archivos PDF
- APIs externas
- Bases de datos

## Ejemplo de Uso

**Pregunta del usuario**: "¿Qué datasets están disponibles?"

**Proceso RAG**:
1. Busca "datasets" en la base de conocimiento
2. Encuentra el documento "Catálogo de Datasets"
3. Incluye esa información en el contexto
4. El modelo genera una respuesta específica sobre los datasets

**Resultado**: Respuesta precisa con información real sobre Dataset 001 y 002

## Configuración Actual

- **Método de búsqueda**: Keywords + matching de texto
- **Top K documentos**: 3
- **Scoring**: Basado en keywords (2 puntos), título (3 puntos), contenido (1 punto por palabra)
- **Modelo**: gpt-4o-mini

## Próximos Pasos

1. ✅ RAG básico implementado
2. 🔄 Agregar más contenido a la base de conocimiento
3. 🔄 Implementar embeddings para búsqueda semántica
4. 🔄 Agregar persistencia de embeddings
5. 🔄 Conectar con fuentes de datos externas

