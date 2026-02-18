import { useState } from 'react'

export default function TeamInput({ onSubmit }) {
  const [teamId, setTeamId] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (teamId) onSubmit(teamId)
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-10">
          <div className="mb-8 text-center">
            <div className="w-14 h-14 bg-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5v-4.5H8v-4h5V3.5l6.5 6.5-6.5 6.5z"/>
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">FPL Genie</h1>
            <p className="text-sm text-gray-500 mt-1">Transfer Intelligence</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Your FPL Team ID
              </label>
              <input
                type="text"
                value={teamId}
                onChange={(e) => setTeamId(e.target.value)}
                placeholder="e.g. 1234567"
                className="w-full px-4 py-3 text-gray-900 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
              <p className="text-xs text-gray-400 mt-1.5">
                Find it in the URL on the FPL website under Points
              </p>
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-3 px-6 rounded-xl transition-colors"
            >
              Get Transfer Suggestions
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
