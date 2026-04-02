export default function PlayersTable({ players, selectedPlayer, onSelectPlayer }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-[#C89B3C]/30 bg-[#0A1428] shadow-sm ring-1 ring-[#C89B3C]/10">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-[#1E3A8A] text-left text-[#F0E6D2]">
            <tr>
              <th className="px-4 py-4 font-semibold">Jogador</th>
              <th className="px-4 py-4 font-semibold">Partidas</th>
              <th className="px-4 py-4 font-semibold">Vitórias</th>
              <th className="px-4 py-4 font-semibold">Derrotas</th>
              <th className="px-4 py-4 font-semibold">Win Rate</th>
              <th className="px-4 py-4 font-semibold">KDA Médio</th>
              <th className="px-4 py-4 font-semibold">Campeão</th>
              <th className="px-4 py-4 font-semibold"></th>
            </tr>
          </thead>

          <tbody>
            {players.map((player) => (
              <tr
                key={player.username}
                className={
                  selectedPlayer === player.username
                    ? "border-t border-[#C89B3C]/30 bg-[#1E3A8A]/40"
                    : "border-t border-[#C89B3C]/20 hover:bg-[#1E3A8A]/30 transition"
                }
              >
                <td className="px-4 py-4 font-semibold text-[#F0E6D2]">
                  {player.username}
                </td>

                <td className="px-4 py-4 text-[#C8AA6E]">
                  {player.totalGames}
                </td>

                <td className="px-4 py-4 text-[#C89B3C] font-semibold">
                  {player.wins}
                </td>

                <td className="px-4 py-4 text-blue-400">
                  {player.losses}
                </td>

                <td className="px-4 py-4 text-[#F0E6D2]">
                  {player.winRate}%
                </td>

                <td className="px-4 py-4 text-[#C8AA6E]">
                  {player.averageKdaRatio}
                </td>

                <td className="px-4 py-4 text-[#F0E6D2]">
                  {player.mostPlayedChampion || "-"}
                </td>

                <td className="px-4 py-4 text-right">
                  <button
                    onClick={() => onSelectPlayer(player.username)}
                    className="inline-flex items-center rounded-xl border border-[#C89B3C] px-3 py-2 font-semibold text-[#C89B3C] transition hover:bg-[#C89B3C] hover:text-[#0A1428]"
                  >
                    Ver
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}