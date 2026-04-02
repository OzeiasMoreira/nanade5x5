function sumPlayers(players) {
  return players.reduce(
    (acc, player) => {
      acc.kills += player.kills
      acc.deaths += player.deaths
      acc.assists += player.assists
      return acc
    },
    { kills: 0, deaths: 0, assists: 0 }
  )
}

export default function MatchCard({ match, onOpen }) {
  const winning = sumPlayers(match.winningTeam)
  const losing = sumPlayers(match.losingTeam)

  return (
    <button
      onClick={() => onOpen(match)}
      className="w-full rounded-3xl border border-[#C89B3C]/30 bg-[#0A1428] p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg hover:bg-[#1E3A8A]/30 ring-1 ring-[#C89B3C]/10"
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8AA6E]">
            Partida
          </div>

          <div className="mt-1 text-lg font-bold text-[#F0E6D2]">
            {match.id}
          </div>

          <div className="mt-1 text-sm text-[#A09B8C]">
            Dia {match.dayNumber} • {match.date}
          </div>
        </div>

        <div className="rounded-2xl border border-[#C89B3C]/30 bg-[#C89B3C]/10 px-3 py-2 text-xs font-bold text-[#C89B3C]">
          5x5
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <div className="rounded-2xl border border-[#C89B3C]/30 bg-[#0F1B3D] p-4">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#C89B3C]">
            Vencedor
          </div>

          <div className="mt-2 text-sm font-semibold text-[#F0E6D2]">
            {winning.kills}/{winning.deaths}/{winning.assists}
          </div>
        </div>

        <div className="rounded-2xl border border-blue-400/30 bg-[#091428] p-4">
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-blue-400">
            Perdedor
          </div>

          <div className="mt-2 text-sm font-semibold text-[#F0E6D2]">
            {losing.kills}/{losing.deaths}/{losing.assists}
          </div>
        </div>
      </div>
    </button>
  )
}