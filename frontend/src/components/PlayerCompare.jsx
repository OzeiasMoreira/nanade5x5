import { useEffect, useMemo, useState } from "react"

function compareMetric(a, b, key) {
  if (a[key] === b[key]) return "Empate"
  return a[key] > b[key] ? a.username : b.username
}

export default function PlayerCompare({ players }) {
  const [left, setLeft] = useState("")
  const [right, setRight] = useState("")

  useEffect(() => {
    if (players.length >= 2 && !left && !right) {
      setLeft(players[0].username)
      setRight(players[1].username)
    }
  }, [players, left, right])

  const playerA = useMemo(() => players.find((item) => item.username === left), [players, left])
  const playerB = useMemo(() => players.find((item) => item.username === right), [players, right])

  if (!playerA || !playerB) return null

  const metrics = [
    { key: "wins", label: "Vitórias" },
    { key: "losses", label: "Derrotas" },
    { key: "totalGames", label: "Partidas" },
    { key: "totalKills", label: "Kills" },
    { key: "totalDeaths", label: "Deaths" },
    { key: "totalAssists", label: "Assists" },
    { key: "totalPdl", label: "PDL" }
  ]

  return (
    <div className="rounded-3xl border border-[#C89B3C]/30 bg-[#0A1428] p-6 shadow-sm ring-1 ring-[#C89B3C]/10">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#F0E6D2]">Comparação 1v1</h2>
        <p className="text-sm text-[#C8AA6E]">Escolha dois jogadores e compare os números</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <select
          value={left}
          onChange={(e) => setLeft(e.target.value)}
          className="h-12 rounded-2xl border border-[#C89B3C]/30 bg-[#091428] px-4 font-medium text-[#F0E6D2] outline-none"
        >
          {players.map((player) => (
            <option key={`left-${player.username}`} value={player.username}>
              {player.username}
            </option>
          ))}
        </select>

        <select
          value={right}
          onChange={(e) => setRight(e.target.value)}
          className="h-12 rounded-2xl border border-[#C89B3C]/30 bg-[#091428] px-4 font-medium text-[#F0E6D2] outline-none"
        >
          {players.map((player) => (
            <option key={`right-${player.username}`} value={player.username}>
              {player.username}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#C89B3C]/20 bg-[#091428] p-5">
          <div className="text-xl font-bold text-[#F0E6D2]">{playerA.username}</div>
          <div className="mt-2 text-sm text-[#C8AA6E]">
            Win Rate {playerA.winRate}% • KDA Médio {playerA.averageKdaRatio}
          </div>
        </div>

        <div className="rounded-3xl border border-[#C89B3C]/20 bg-[#091428] p-5">
          <div className="text-xl font-bold text-[#F0E6D2]">{playerB.username}</div>
          <div className="mt-2 text-sm text-[#C8AA6E]">
            Win Rate {playerB.winRate}% • KDA Médio {playerB.averageKdaRatio}
          </div>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-3xl border border-[#C89B3C]/30">
        <table className="min-w-full text-sm">
          <thead className="bg-[#1E3A8A] text-left text-[#F0E6D2]">
            <tr>
              <th className="px-4 py-4 font-semibold">Métrica</th>
              <th className="px-4 py-4 font-semibold">{playerA.username}</th>
              <th className="px-4 py-4 font-semibold">{playerB.username}</th>
              <th className="px-4 py-4 font-semibold">Melhor</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map((metric) => (
              <tr
                key={metric.key}
                className="border-t border-[#C89B3C]/20 hover:bg-[#1E3A8A]/20 transition"
              >
                <td className="px-4 py-4 font-semibold text-[#F0E6D2]">{metric.label}</td>
                <td className="px-4 py-4 text-[#C8AA6E]">{playerA[metric.key]}</td>
                <td className="px-4 py-4 text-[#C8AA6E]">{playerB[metric.key]}</td>
                <td className="px-4 py-4 font-semibold text-[#C89B3C]">
                  {compareMetric(playerA, playerB, metric.key)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}