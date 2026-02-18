const POSITION_LABELS = { 1: 'GK', 2: 'DEF', 3: 'MID', 4: 'FWD' }
const POSITION_COLORS = { 1: '#fbbf24', 2: '#60a5fa', 3: '#4ade80', 4: '#f87171' }

function PlayerPin({ player }) {
  const bgColor = POSITION_COLORS[player.position_id] || '#9ca3af'
  return (
    <div className="flex flex-col items-center gap-0.5 w-14">
      <div className="relative">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-[11px] font-bold text-gray-900 shadow"
          style={{ backgroundColor: bgColor }}
        >
          {POSITION_LABELS[player.position_id]}
        </div>
        {player.is_captain && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center text-[8px] font-black text-gray-900 border-2 border-white">
            C
          </div>
        )}
        {player.is_vice_captain && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-gray-200 rounded-full flex items-center justify-center text-[8px] font-black text-gray-700 border-2 border-white">
            V
          </div>
        )}
        {player.is_injured && (
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[8px] font-black text-white border-2 border-white">
            !
          </div>
        )}
      </div>
      <div className="text-white text-[10px] font-semibold text-center leading-tight w-full truncate px-0.5 text-center drop-shadow">
        {player.web_name}
      </div>
      <div className="text-green-200 text-[9px]">£{player.now_cost?.toFixed(1)}m</div>
    </div>
  )
}

export default function Formation({ squad }) {
  const starters = squad.filter(p => p.squad_position <= 11)
  const subs = squad.filter(p => p.squad_position > 11)

  const gk = starters.filter(p => p.position_id === 1)
  const defenders = starters.filter(p => p.position_id === 2)
  const midfielders = starters.filter(p => p.position_id === 3)
  const forwards = starters.filter(p => p.position_id === 4)

  const formation = `${defenders.length}-${midfielders.length}-${forwards.length}`

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-gray-900">Your Squad</h2>
        <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
          {formation}
        </span>
      </div>

      {/* Pitch */}
      <div
        className="rounded-2xl px-3 pt-4 pb-6 relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #15803d 0%, #166534 100%)' }}
      >
        {/* Pitch markings */}
        <div className="absolute inset-x-0 top-1/2 h-px bg-white/15" />
        <div className="absolute left-1/2 top-1/2 w-20 h-20 rounded-full border border-white/15 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute inset-x-[20%] bottom-0 h-12 border-t border-l border-r border-white/10 rounded-none" />
        <div className="absolute inset-x-[20%] top-0 h-12 border-b border-l border-r border-white/10 rounded-none" />

        {/* Player rows: attack → defence top to bottom */}
        <div className="relative z-10 flex flex-col gap-5 py-2">
          <div className="flex justify-center gap-1">
            {forwards.map(p => <PlayerPin key={p.player_id} player={p} />)}
          </div>
          <div className="flex justify-center gap-1">
            {midfielders.map(p => <PlayerPin key={p.player_id} player={p} />)}
          </div>
          <div className="flex justify-center gap-1">
            {defenders.map(p => <PlayerPin key={p.player_id} player={p} />)}
          </div>
          <div className="flex justify-center gap-1">
            {gk.map(p => <PlayerPin key={p.player_id} player={p} />)}
          </div>
        </div>
      </div>

      {/* Substitutes */}
      <div className="mt-3 bg-gray-100 rounded-2xl px-4 py-3">
        <div className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest mb-3">
          Substitutes
        </div>
        <div className="flex justify-center gap-4">
          {subs.map(p => (
            <div key={p.player_id} className="flex flex-col items-center gap-0.5 w-14">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-[10px] font-bold text-gray-600">
                  {POSITION_LABELS[p.position_id]}
                </div>
                {p.is_injured && (
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[8px] font-black text-white border-2 border-white">
                    !
                  </div>
                )}
              </div>
              <div className="text-gray-700 text-[10px] font-semibold text-center leading-tight w-full truncate px-0.5 text-center">
                {p.web_name}
              </div>
              <div className="text-gray-400 text-[9px]">£{p.now_cost?.toFixed(1)}m</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
