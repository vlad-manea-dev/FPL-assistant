import Formation from './Formation'

export default function TransferList({ data, onBack }) {
  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 mb-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900">FPL Genie</h1>
              <p className="text-sm text-gray-500 mt-0.5">{data.team_name}</p>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-400">Bank</div>
              <div className="text-lg font-bold text-green-600">£{data.bank.toFixed(1)}m</div>
            </div>
          </div>
        </div>

        {/* Formation */}
        {data.squad && data.squad.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 mb-5">
            <Formation squad={data.squad} />
          </div>
        )}

        {/* Transfer Suggestions */}
        <div className="mb-5">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-widest mb-3 px-1">
            Top Transfer Suggestions
          </p>
          <div className="space-y-3">
            {data.suggestions.map((transfer, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5">
                <div className="flex items-center gap-4 mb-3">
                  <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500 flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div className="flex-1 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                    {/* OUT */}
                    <div>
                      <div className="inline-block text-[10px] font-semibold text-red-500 bg-red-50 px-2 py-0.5 rounded mb-1">
                        OUT
                      </div>
                      <div className="font-semibold text-gray-900 text-sm">{transfer.out.name}</div>
                      <div className="text-xs text-gray-400">
                        £{transfer.out.cost.toFixed(1)}m · {transfer.out.score.toFixed(1)} pts
                      </div>
                    </div>

                    {/* Arrow + improvement */}
                    <div className="text-center">
                      <div className="text-gray-300 text-lg">→</div>
                      <div className="text-xs font-bold text-green-600">
                        +{transfer.improvement.toFixed(1)}
                      </div>
                    </div>

                    {/* IN */}
                    <div className="text-right">
                      <div className="inline-block text-[10px] font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded mb-1">
                        IN
                      </div>
                      <div className="font-semibold text-gray-900 text-sm">{transfer.in.name}</div>
                      <div className="text-xs text-gray-400">
                        £{transfer.in.cost.toFixed(1)}m · {transfer.in.score.toFixed(1)} pts
                      </div>
                    </div>
                  </div>
                </div>

                {/* Reasoning */}
                {transfer.reasoning && transfer.reasoning.length > 0 && (
                  <div className="border-t border-gray-100 pt-3 space-y-1.5">
                    {transfer.reasoning.map((reason, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1.5 flex-shrink-0" />
                        <p className="text-xs text-gray-500 leading-relaxed">{reason}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={onBack}
          className="w-full bg-white text-gray-600 text-sm font-medium py-3 px-6 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"
        >
          ← Back
        </button>
      </div>
    </div>
  )
}
