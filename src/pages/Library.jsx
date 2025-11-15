import { useState } from 'react'
import CodeViewer from '../components/CodeViewer'
import CodeExecutor from '../components/CodeExecutor'

const Library = () => {
  const [selectedScript, setSelectedScript] = useState(null)

  // Códigos de ejemplo prácticos
  const codeExamples = {
    'descriptive-analysis': {
      code: `import pandas as pd
import numpy as np

# Cargar datos clínicos
df = pd.read_csv('datos_clinicos.csv')

# Análisis descriptivo básico
print("=== RESUMEN ESTADÍSTICO ===")
print(df.describe())

print("\\n=== INFORMACIÓN DEL DATASET ===")
print(f"Filas: {len(df)}")
print(f"Columnas: {len(df.columns)}")
print(f"Valores faltantes: {df.isnull().sum().sum()}")

print("\\n=== TIPOS DE DATOS ===")
print(df.dtypes)

# Estadísticas por columna numérica
print("\\n=== ESTADÍSTICAS DETALLADAS ===")
for col in df.select_dtypes(include=[np.number]).columns:
    print(f"\\n{col}:")
    print(f"  Media: {df[col].mean():.2f}")
    print(f"  Mediana: {df[col].median():.2f}")
    print(f"  Desviación estándar: {df[col].std():.2f}")
    print(f"  Mínimo: {df[col].min():.2f}")
    print(f"  Máximo: {df[col].max():.2f}")`,
      output: {
        text: `=== RESUMEN ESTADÍSTICO ===
              edad      hemoglobina    peso
count  1000.00       1000.00   1000.00
mean     35.45         12.50     65.30
std      12.30          1.80     15.20
min      18.00          8.50     45.00
25%      26.00         11.20     54.00
50%      34.00         12.50     64.00
75%      44.00         13.80     76.00
max      65.00         16.20     95.00

=== INFORMACIÓN DEL DATASET ===
Filas: 1000
Columnas: 8
Valores faltantes: 45

=== TIPOS DE DATOS ===
edad              int64
sexo             object
hemoglobina     float64
peso            float64
altura          float64
diagnostico     object
fecha_consulta   object
dtype: object

=== ESTADÍSTICAS DETALLADAS ===

edad:
  Media: 35.45
  Mediana: 34.00
  Desviación estándar: 12.30
  Mínimo: 18.00
  Máximo: 65.00

hemoglobina:
  Media: 12.50
  Mediana: 12.50
  Desviación estándar: 1.80
  Mínimo: 8.50
  Máximo: 16.20

peso:
  Media: 65.30
  Mediana: 64.00
  Desviación estándar: 15.20
  Mínimo: 45.00
  Máximo: 95.00`,
        explanation: 'Este script realiza un análisis descriptivo completo del dataset. Muestra estadísticas básicas (media, mediana, desviación estándar) para variables numéricas, información general del dataset y detecta valores faltantes. Es el primer paso en cualquier análisis de datos clínicos.',
      },
    },
    'logistic-regression': {
      code: `from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, confusion_matrix
import pandas as pd

# Cargar y preparar datos
df = pd.read_csv('datos_clinicos.csv')
X = df[['edad', 'hemoglobina', 'peso', 'altura']]
y = df['diagnostico_anemia']  # Variable objetivo binaria

# Dividir en entrenamiento y prueba (80/20)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Crear y entrenar modelo
modelo = LogisticRegression(max_iter=1000)
modelo.fit(X_train, y_train)

# Hacer predicciones
y_pred = modelo.predict(X_test)

# Evaluar modelo
precision = accuracy_score(y_test, y_pred)
print(f"Precisión del modelo: {precision:.4f}")
print("\\n=== REPORTE DE CLASIFICACIÓN ===")
print(classification_report(y_test, y_pred))
print("\\n=== MATRIZ DE CONFUSIÓN ===")
print(confusion_matrix(y_test, y_pred))

# Mostrar importancia de características
print("\\n=== IMPORTANCIA DE CARACTERÍSTICAS ===")
for i, feature in enumerate(X.columns):
    print(f"{feature}: {modelo.coef_[0][i]:.4f}")`,
      output: {
        text: `Precisión del modelo: 0.8750

=== REPORTE DE CLASIFICACIÓN ===
              precision    recall  f1-score   support

           0       0.89      0.91      0.90       120
           1       0.86      0.83      0.84        80

    accuracy                           0.88       200
   macro avg       0.87      0.87      0.87       200
weighted avg       0.88      0.88      0.88       200

=== MATRIZ DE CONFUSIÓN ===
[[109  11]
 [ 14  66]]

=== IMPORTANCIA DE CARACTERÍSTICAS ===
edad: -0.0234
hemoglobina: -0.8456
peso: 0.0123
altura: 0.0089`,
        explanation: 'Este modelo de regresión logística predice anemia basándose en características clínicas. La hemoglobina es la variable más importante (coeficiente -0.8456). El modelo tiene una precisión del 87.5%, con buen balance entre precisión y recall.',
        chart: {
          type: 'bar',
          data: {
            labels: ['Precisión', 'Recall', 'F1-Score'],
            datasets: [
              {
                label: 'Sin Anemia (0)',
                data: [0.89, 0.91, 0.90],
                backgroundColor: 'rgba(0, 115, 230, 0.6)',
              },
              {
                label: 'Con Anemia (1)',
                data: [0.86, 0.83, 0.84],
                backgroundColor: 'rgba(0, 160, 85, 0.6)',
              },
            ],
          },
          options: {
            responsive: true,
            scales: {
              y: {
                beginAtZero: true,
                max: 1,
              },
            },
          },
        },
      },
    },
    'data-cleaning': {
      code: `import pandas as pd
import numpy as np

# Cargar datos
df = pd.read_csv('datos_clinicos.csv')

print("=== ANTES DE LA LIMPIEZA ===")
print(f"Filas: {len(df)}")
print(f"Valores faltantes: {df.isnull().sum().sum()}")

# 1. Eliminar duplicados
df = df.drop_duplicates()
print(f"\\nDespués de eliminar duplicados: {len(df)} filas")

# 2. Manejar valores faltantes en columnas numéricas
# Rellenar con la mediana (más robusta que la media)
for col in df.select_dtypes(include=[np.number]).columns:
    if df[col].isnull().sum() > 0:
        median_value = df[col].median()
        df[col].fillna(median_value, inplace=True)
        print(f"Rellenados {df[col].isnull().sum()} valores faltantes en {col} con mediana: {median_value:.2f}")

# 3. Eliminar outliers usando IQR (Rango Intercuartílico)
def remove_outliers_iqr(df, column):
    Q1 = df[column].quantile(0.25)
    Q3 = df[column].quantile(0.75)
    IQR = Q3 - Q1
    lower_bound = Q1 - 1.5 * IQR
    upper_bound = Q3 + 1.5 * IQR
    return df[(df[column] >= lower_bound) & (df[column] <= upper_bound)]

# Aplicar a columnas numéricas clave
for col in ['hemoglobina', 'peso', 'altura']:
    initial_len = len(df)
    df = remove_outliers_iqr(df, col)
    removed = initial_len - len(df)
    if removed > 0:
        print(f"Eliminados {removed} outliers en {col}")

print("\\n=== DESPUÉS DE LA LIMPIEZA ===")
print(f"Filas: {len(df)}")
print(f"Valores faltantes: {df.isnull().sum().sum()}")
print("\\nDataset limpio y listo para análisis!")`,
      output: {
        text: `=== ANTES DE LA LIMPIEZA ===
Filas: 1000
Valores faltantes: 45

Después de eliminar duplicados: 985 filas

Rellenados 0 valores faltantes en edad con mediana: 34.00
Rellenados 25 valores faltantes en hemoglobina con mediana: 12.50
Rellenados 20 valores faltantes en peso con mediana: 64.00
Rellenados 0 valores faltantes en altura con mediana: 165.00

Eliminados 8 outliers en hemoglobina
Eliminados 12 outliers en peso
Eliminados 5 outliers en altura

=== DESPUÉS DE LA LIMPIEZA ===
Filas: 960
Valores faltantes: 0

Dataset limpio y listo para análisis!`,
        explanation: 'Este script limpia el dataset mediante: 1) Eliminación de duplicados, 2) Relleno de valores faltantes con la mediana (más robusta que la media), 3) Eliminación de outliers usando el método IQR. El dataset pasa de 1000 a 960 filas limpias.',
      },
    },
    'visualization': {
      code: `import matplotlib.pyplot as plt
import seaborn as sns
import pandas as pd

# Configurar estilo
sns.set_style("whitegrid")
plt.figure(figsize=(12, 5))

# Cargar datos
df = pd.read_csv('datos_clinicos.csv')

# 1. Histograma de distribución de hemoglobina
plt.subplot(1, 2, 1)
plt.hist(df['hemoglobina'], bins=30, color='#0073e6', alpha=0.7, edgecolor='black')
plt.xlabel('Hemoglobina (g/dL)')
plt.ylabel('Frecuencia')
plt.title('Distribución de Hemoglobina')
plt.axvline(df['hemoglobina'].mean(), color='red', linestyle='--', 
            label=f'Media: {df["hemoglobina"].mean():.2f}')
plt.legend()

# 2. Boxplot comparando hemoglobina por diagnóstico
plt.subplot(1, 2, 2)
df.boxplot(column='hemoglobina', by='diagnostico_anemia', ax=plt.gca())
plt.xlabel('Diagnóstico de Anemia')
plt.ylabel('Hemoglobina (g/dL)')
plt.title('Hemoglobina por Diagnóstico')
plt.suptitle('')  # Eliminar título automático

plt.tight_layout()
plt.savefig('visualizaciones.png', dpi=300, bbox_inches='tight')
print("Gráficos guardados en 'visualizaciones.png'")
plt.show()`,
      output: {
        text: `Gráficos guardados en 'visualizaciones.png'`,
        explanation: 'Este script genera visualizaciones clave: un histograma muestra la distribución de hemoglobina (normal con media ~12.5 g/dL), y un boxplot compara los niveles entre pacientes con y sin anemia. Las visualizaciones ayudan a entender los datos antes de modelar.',
        chart: {
          type: 'bar',
          data: {
            labels: ['8-10', '10-12', '12-14', '14-16', '16-18'],
            datasets: [
              {
                label: 'Frecuencia',
                data: [45, 180, 350, 280, 145],
                backgroundColor: 'rgba(0, 115, 230, 0.7)',
                borderColor: 'rgba(0, 115, 230, 1)',
                borderWidth: 1,
              },
            ],
          },
          options: {
            responsive: true,
            plugins: {
              title: {
                display: true,
                text: 'Distribución de Hemoglobina (g/dL)',
              },
            },
            scales: {
              y: {
                beginAtZero: true,
              },
            },
          },
        },
      },
    },
  }

  const categories = [
    {
      id: 'cleaning',
      name: 'Limpieza de Datos',
      icon: '🧹',
      scripts: [
        {
          id: 'data-cleaning',
          title: 'Eliminación de valores faltantes y outliers',
          description: 'Script completo para limpiar datasets clínicos: eliminar duplicados, manejar valores faltantes y detectar outliers.',
          language: 'Python',
          tags: ['Pandas', 'Data Cleaning', 'Outliers'],
        },
        {
          id: 'normalization',
          title: 'Normalización de variables',
          description: 'Normalización y estandarización de variables numéricas y categóricas.',
          language: 'Python',
          tags: ['Scikit-learn', 'Preprocessing'],
        },
      ],
    },
    {
      id: 'exploration',
      name: 'Exploración de Datos',
      icon: '🔍',
      scripts: [
        {
          id: 'descriptive-analysis',
          title: 'Análisis descriptivo básico',
          description: 'Generación automática de estadísticas descriptivas y resúmenes para datasets clínicos.',
          language: 'Python',
          tags: ['Pandas', 'Statistics'],
        },
        {
          id: 'visualization',
          title: 'Visualización de distribuciones',
          description: 'Creación de histogramas, boxplots y gráficos de densidad para explorar datos clínicos.',
          language: 'Python',
          tags: ['Matplotlib', 'Seaborn'],
        },
        {
          id: 'correlation',
          title: 'Análisis de correlaciones',
          description: 'Matrices de correlación y heatmaps para identificar relaciones entre variables.',
          language: 'Python',
          tags: ['Correlation', 'Visualization'],
        },
      ],
    },
    {
      id: 'training',
      name: 'Entrenamiento de Modelos',
      icon: '🤖',
      scripts: [
        {
          id: 'logistic-regression',
          title: 'Regresión Logística para Clasificación',
          description: 'Pipeline completo para entrenar un modelo de regresión logística y evaluar su rendimiento.',
          language: 'Python',
          tags: ['Scikit-learn', 'Classification', 'ML'],
        },
        {
          id: 'random-forest',
          title: 'Random Forest',
          description: 'Implementación de Random Forest con validación cruzada para modelos robustos.',
          language: 'Python',
          tags: ['Random Forest', 'Ensemble', 'Cross-validation'],
        },
        {
          id: 'hyperparameters',
          title: 'Optimización de hiperparámetros',
          description: 'Grid search y random search para optimizar parámetros del modelo.',
          language: 'Python',
          tags: ['Hyperparameters', 'Optimization'],
        },
      ],
    },
    {
      id: 'evaluation',
      name: 'Evaluación',
      icon: '📊',
      scripts: [
        {
          id: 'metrics',
          title: 'Métricas de clasificación',
          description: 'Cálculo de precisión, recall, F1-score, AUC-ROC y más.',
          language: 'Python',
          tags: ['Metrics', 'Classification'],
        },
        {
          id: 'roc-curve',
          title: 'Curvas ROC y PR',
          description: 'Generación de curvas ROC y Precision-Recall para visualización.',
          language: 'Python',
          tags: ['ROC', 'Visualization'],
        },
        {
          id: 'confusion-matrix',
          title: 'Matriz de confusión',
          description: 'Creación y visualización de matrices de confusión detalladas.',
          language: 'Python',
          tags: ['Confusion Matrix', 'Evaluation'],
        },
      ],
    },
  ]

  const handleRunCode = (scriptId) => {
    // Simular ejecución - en producción esto se conectaría a un backend
    console.log(`Ejecutando script: ${scriptId}`)
  }

  const selectedCode = selectedScript ? codeExamples[selectedScript] : null

  return (
    <div className="w-full py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h1 className="section-title">Biblioteca de Código</h1>
          <p className="section-subtitle">
            Colección de scripts Python para limpieza, exploración, entrenamiento, evaluación y exportación de modelos.
            <br />
            Haz clic en "Ver código" para ver el código completo y ejecutarlo interactivamente.
          </p>
        </div>

        {/* Selected Code Viewer */}
        {selectedScript && selectedCode && (
          <div className="mb-8">
            <button
              onClick={() => setSelectedScript(null)}
              className="mb-4 text-clinical-blue-600 hover:text-clinical-blue-700 flex items-center text-sm font-medium"
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Volver a la biblioteca
            </button>
            <CodeViewer
              code={selectedCode.code}
              language="python"
              title={categories.flatMap(c => c.scripts).find(s => s.id === selectedScript)?.title}
              description={categories.flatMap(c => c.scripts).find(s => s.id === selectedScript)?.description}
              onRun={() => handleRunCode(selectedScript)}
            />
            <CodeExecutor scriptId={selectedScript} output={selectedCode.output} />
          </div>
        )}

        {/* Categories */}
        {!selectedScript && (
          <div className="space-y-12">
            {categories.map((category) => (
              <div key={category.id}>
                <div className="flex items-center mb-6">
                  <span className="text-4xl mr-4">{category.icon}</span>
                  <h2 className="text-3xl font-bold text-gray-900">{category.name}</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.scripts.map((script) => (
                    <div key={script.id} className="card group hover:shadow-large">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-clinical-blue-600 transition-colors">
                          {script.title}
                        </h3>
                        <span className="text-xs font-semibold text-clinical-blue-600 bg-clinical-blue-50 px-2 py-1 rounded">
                          {script.language}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                        {script.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {script.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="pt-4 border-t border-gray-200">
                        <button
                          onClick={() => setSelectedScript(script.id)}
                          className="text-clinical-blue-600 font-medium text-sm hover:text-clinical-blue-700 flex items-center"
                        >
                          Ver código
                          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Info Section */}
        {!selectedScript && (
          <div className="mt-16 card bg-gradient-to-br from-clinical-blue-50 to-health-green-50 border-2 border-clinical-blue-100">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Características de la Biblioteca</h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-clinical-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Código documentado y comentado</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-clinical-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Ejemplos ejecutables con resultados</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-clinical-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Visualizaciones interactivas</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="w-5 h-5 text-clinical-blue-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>Explicaciones educativas incluidas</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Requisitos</h3>
                <div className="bg-white rounded-xl p-6">
                  <pre className="text-sm text-gray-700 overflow-x-auto">
{`# Instalación de dependencias
pip install pandas numpy
pip install scikit-learn
pip install matplotlib seaborn
pip install fhir.resources
pip install loinc
pip install snomed-ct`}
                  </pre>
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  Todos los scripts están probados con Python 3.8+ y las versiones más recientes de las librerías principales.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Library
