import ChampionIcon from "./ChampionIcon"
import RoleBadge from "./RoleBadge"
import WinBadge from "./WinBadge"

function kdaText(player) {
  return `${player.kills}/${player.deaths}/${player.assists}`
}

function kdaRatio(player) {
  if (player.deaths === 0) return "Perfect"
  return ((player.kills + player.assists) / player.deaths).toFixed(2)
}

export default function TeamTable({ title, players, winner }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#C89B3C]/30 bg-[#0A1428] shadow-sm ring-1 ring-[#C89B3C]/10">
      <div className="flex items-center justify-between border-b border-[#C89B3C]/20 px-5 py-4">
        <div className="text-lg font-bold text-[#F0E6D2]">{title}</div>
        <div
          className={
            winner
              ? "rounded-full border border-[#C89B3C]/40 bg-[#C89B3C]/10 px-3 py-1 text-xs font-bold text-[#C89B3C]"
              : "rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-1 text-xs font-bold text-blue-300"
          }
        >
          {winner ? "Vitória" : "Derrota"}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-[#1E3A8A] text-left text-[#F0E6D2]">
            <tr>
              <th className="px-4 py-4 font-semibold">Status</th>
              <th className="px-4 py-4 font-semibold">Role</th>
              <th className="px-4 py-4 font-semibold">Campeão</th>
              <th className="px-4 py-4 font-semibold">Jogador</th>
              <th className="px-4 py-4 font-semibold">KDA</th>
              <th className="px-4 py-4 font-semibold">Ratio</th>
              <th className="px-4 py-4 font-semibold">PDL</th>
            </tr>
          </thead>

          <tbody>
            {players.map((player) => (
              <tr
                key={`${title}-${player.username}-${player.ordem}`}
                className="border-t border-[#C89B3C]/20 hover:bg-[#1E3A8A]/20 transition"
              >
                <td className="px-4 py-4">
                  <WinBadge win={player.win} />
                </td>

                <td className="px-4 py-4">
                  <RoleBadge role={player.role} />
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <ChampionIcon champion={player.champion} />
                    <span className="font-medium text-[#F0E6D2]">
                      {player.champion}
                    </span>
                  </div>
                </td>

                <td className="px-4 py-4 font-semibold text-[#F0E6D2]">
                  {player.username}
                </td>

                <td className="px-4 py-4 text-[#C8AA6E]">
                  {kdaText(player)}
                </td>

                <td className="px-4 py-4 text-[#F0E6D2]">
                  {kdaRatio(player)}
                </td>

                <td
                  className={
                    player.pdl >= 0
                      ? "px-4 py-4 font-semibold text-[#C89B3C]"
                      : "px-4 py-4 font-semibold text-blue-300"
                  }
                >
                  {player.pdl > 0 ? `+${player.pdl}` : player.pdl}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}