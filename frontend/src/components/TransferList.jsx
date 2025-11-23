export default function TransferList({ data, onBack }) {
  return (
    <div className="min-h-screen bg-neu-bg p-8">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl bg-neu-bg p-6 mb-8" style={{
          boxShadow: '15px 15px 30px #bebec0, -15px -15px 30px #ffffff'
        }}>
          <h1 className="text-4xl font-bold text-neu-primary">FPL GENIE</h1>
          <p className="text-xl mt-2 text-gray-700">{data.team_name}</p>
          <p className="text-lg text-gray-600">Bank: £{data.bank.toFixed(1)}m</p>
        </div>
        <h2 className="text-2xl font-bold mb-6 text-neu-primary px-4">
          TOP 10 SUGGESTIONS
        </h2>
        <div className="space-y-4">
          {data.suggestions.map((transfer, idx) => (
            <div key={idx} className="rounded-2xl bg-neu-bg p-6 grid grid-cols-3 gap-4 items-center transition-all hover:scale-[1.02]" style={{
              boxShadow: '10px 10px 20px #bebec0, -10px -10px 20px #ffffff'
            }}>
              <div className="text-center">
                <div className="text-xl font-bold mb-3 text-neu-primary">{idx + 1}</div>
                <div className="inline-block px-4 py-1 rounded-lg text-white bg-gradient-to-br from-red-400 to-red-600 text-xs font-semibold mb-2">OUT</div>
                <div className="mt-2 font-bold text-lg text-gray-800">{transfer.out.name}</div>
                <div className="text-sm text-gray-600">£{transfer.out.cost.toFixed(1)}m</div>
                <div className="text-xs text-gray-500">Score: {transfer.out.score.toFixed(1)}</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-neu-accent">→</div>
                <div className="text-sm mt-2 font-semibold text-neu-primary">+{transfer.improvement.toFixed(1)}</div>
              </div>
              <div className="text-center">
                <div className="inline-block px-4 py-1 rounded-lg text-white bg-gradient-to-br from-green-400 to-green-600 text-xs font-semibold mb-2">IN</div>
                <div className="mt-2 font-bold text-lg text-gray-800">{transfer.in.name}</div>
                <div className="text-sm text-gray-600">£{transfer.in.cost.toFixed(1)}m</div>
                <div className="text-xs text-gray-500">Score: {transfer.in.score.toFixed(1)}</div>
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={onBack}
          className="mt-8 bg-neu-bg text-neu-primary text-lg font-semibold py-4 px-8 rounded-2xl hover:bg-neu-primary hover:text-white transition-all active:scale-95"
          style={{
            boxShadow: '10px 10px 20px #bebec0, -10px -10px 20px #ffffff'
          }}
        >
          ← Back
        </button>
      </div>
    </div>
  )
}
