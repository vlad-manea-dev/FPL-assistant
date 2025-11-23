import { useState } from 'react'

export default function TeamInput({ onSubmit }) {
  const [teamId, setTeamId] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (teamId) onSubmit(teamId)
  }

  return (
    <div className="min-h-screen bg-neu-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="rounded-3xl bg-neu-bg p-12" style={{
          boxShadow: '20px 20px 60px #bebec0, -20px -20px 60px #ffffff'
        }}>
          <h1 className="text-6xl font-bold text-neu-primary mb-2 text-center">
            FPL GENIE
          </h1>
          <p className="text-center text-neu-secondary mb-8 text-sm">Transfer Intelligence</p>
          <form onSubmit={handleSubmit} className="space-y-6">
            <input
              type="text"
              value={teamId}
              onChange={(e) => setTeamId(e.target.value)}
              placeholder="Enter Team ID"
              className="w-full px-6 py-4 text-lg text-gray-700 bg-neu-bg rounded-2xl focus:outline-none transition-all"
              style={{
                boxShadow: 'inset 8px 8px 16px #bebec0, inset -8px -8px 16px #ffffff'
              }}
            />
            <button
              type="submit"
              className="w-full bg-neu-primary text-white text-lg font-semibold py-4 px-8 rounded-2xl hover:bg-neu-secondary transition-all active:scale-95"
              style={{
                boxShadow: '10px 10px 20px #bebec0, -10px -10px 20px #ffffff'
              }}
            >
              Get Transfers
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
