import { useState } from 'react'
import TeamInput from './components/TeamInput'
import TransferList from './components/TransferList'

export default function App() {
  const [view, setView] = useState('input')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (teamId) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`http://localhost:8000/api/transfers/${teamId}`)
      if (!response.ok) throw new Error('Failed to fetch')
      const result = await response.json()
      setData(result)
      setView('results')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleBack = () => {
    setView('input')
    setData(null)
  }

  if (loading) return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-sm font-medium text-gray-600">Analysing your squad...</p>
      </div>
    </div>
  )

  if (error) return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="bg-white rounded-2xl border border-red-200 p-8 max-w-sm text-center shadow-sm">
        <p className="text-red-600 font-semibold">Something went wrong</p>
        <p className="text-gray-500 text-sm mt-1">{error}</p>
        <button
          onClick={() => setError(null)}
          className="mt-4 text-sm text-green-600 font-medium hover:underline"
        >
          Try again
        </button>
      </div>
    </div>
  )

  return view === 'input' ? <TeamInput onSubmit={handleSubmit} /> : <TransferList data={data} onBack={handleBack} />
}
