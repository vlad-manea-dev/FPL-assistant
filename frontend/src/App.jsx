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

  if (loading) return <div className="min-h-screen bg-neu-bg flex items-center justify-center text-3xl font-semibold text-neu-primary">Loading...</div>
  if (error) return <div className="min-h-screen bg-neu-bg flex items-center justify-center text-2xl font-semibold text-red-600">Error: {error}</div>

  return view === 'input' ? <TeamInput onSubmit={handleSubmit} /> : <TransferList data={data} onBack={handleBack} />
}
