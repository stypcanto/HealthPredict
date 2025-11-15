import { useState } from 'react'
import { Line, Bar, Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

const CodeExecutor = ({ scriptId, output }) => {
  const [activeTab, setActiveTab] = useState('output')

  if (!output) return null

  return (
    <div className="card mt-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-900">Resultados</h3>
        <div className="flex gap-2">
          {output.data && (
            <button
              onClick={() => setActiveTab('data')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'data'
                  ? 'bg-clinical-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Datos
            </button>
          )}
          {output.chart && (
            <button
              onClick={() => setActiveTab('chart')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'chart'
                  ? 'bg-clinical-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Gráfico
            </button>
          )}
          <button
            onClick={() => setActiveTab('output')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'output'
                ? 'bg-clinical-blue-500 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Salida
          </button>
        </div>
      </div>

      <div className="mt-4">
        {activeTab === 'output' && (
          <div className="bg-gray-900 rounded-lg p-4">
            <pre className="text-sm text-green-400 font-mono whitespace-pre-wrap">
              {output.text || output.console}
            </pre>
          </div>
        )}

        {activeTab === 'data' && output.data && (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  {output.data.columns?.map((col, idx) => (
                    <th key={idx} className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {output.data.rows?.slice(0, 10).map((row, rowIdx) => (
                  <tr key={rowIdx}>
                    {row.map((cell, cellIdx) => (
                      <td key={cellIdx} className="px-4 py-3 text-sm text-gray-700">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {output.data.rows && output.data.rows.length > 10 && (
              <p className="text-sm text-gray-500 mt-2 text-center">
                Mostrando 10 de {output.data.rows.length} filas
              </p>
            )}
          </div>
        )}

        {activeTab === 'chart' && output.chart && (
          <div className="bg-white p-6 rounded-lg">
            {output.chart.type === 'line' && output.chart.data && (
              <Line data={output.chart.data} options={output.chart.options} />
            )}
            {output.chart.type === 'bar' && output.chart.data && (
              <Bar data={output.chart.data} options={output.chart.options} />
            )}
            {output.chart.type === 'doughnut' && output.chart.data && (
              <Doughnut data={output.chart.data} options={output.chart.options} />
            )}
          </div>
        )}
      </div>

      {output.explanation && (
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border-l-4 border-clinical-blue-500">
          <h4 className="font-semibold text-gray-900 mb-2">💡 Explicación</h4>
          <p className="text-sm text-gray-700">{output.explanation}</p>
        </div>
      )}
    </div>
  )
}

export default CodeExecutor

