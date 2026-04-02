import { useEffect, useMemo, useState } from "react"
import { Search, Shield, Trophy, Users } from "lucide-react"
import ErrorState from "../components/ErrorState"
import Loading from "../components/Loading"
import MatchCard from "../components/MatchCard"
import PlayerCompare from "../components/PlayerCompare"
import PlayersTable from "../components/PlayersTable"
import SectionTitle from "../components/SectionTitle"
import TeamTable from "../components/TeamTable"
import { getMatches, getPlayers, getStats, getPlayerMatches } from "../services/api"

function Header({ stats }) {
  return (
    <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0A1428] via-[#0F1B3D] to-[#1E3A8A] p-8 text-[#F0E6D2] shadow-2xl ring-1 ring-[#C89B3C]/20">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex rounded-full border border-[#C89B3C] bg-[#C89B3C]/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#F0E6D2]">
            nanade5x5
          </div>
          <h1 className="mt-4 text-4xl font-black tracking-tight text-[#F0E6D2] sm:text-5xl">
            Custom Games Statistics
          </h1>
          <p className="mt-3 text-sm text-[#C8AA6E] sm:text-base">
            Ranking, histórico das partidas, comparação de jogadores e ícones de campeões.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-[#C89B3C]/30 bg-[#C89B3C]/10 p-4 backdrop-blur">
            <div className="text-2xl font-black text-[#F0E6D2]">{stats?.mostGames?.totalGames ?? 0}</div>
            <div className="text-xs text-[#C8AA6E]">Mais jogos</div>
          </div>
          <div className="rounded-2xl border border-[#C89B3C]/30 bg-[#C89B3C]/10 p-4 backdrop-blur">
            <div className="text-2xl font-black text-[#F0E6D2]">{stats?.bestWinrate?.winRate ?? 0}%</div>
            <div className="text-xs text-[#C8AA6E]">Melhor WR</div>
          </div>
          <div className="rounded-2xl border border-[#C89B3C]/30 bg-[#C89B3C]/10 p-4 backdrop-blur">
            <div className="text-2xl font-black text-[#F0E6D2]">5x5</div>
            <div className="text-xs text-[#C8AA6E]">Custom</div>
          </div>
          <div className="rounded-2xl border border-[#C89B3C]/30 bg-[#C89B3C]/10 p-4 backdrop-blur">
            <div className="text-2xl font-black text-[#F0E6D2]">LoL</div>
            <div className="text-xs text-[#C8AA6E]">Data Dragon</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Leaders({ stats }) {
  if (!stats) return null

  const cards = [
    { label: "Mais Partidas", value: stats.mostGames?.username, extra: `${stats.mostGames?.totalGames ?? 0} jogos` },
    { label: "Melhor Winrate", value: stats.bestWinrate?.username, extra: `${stats.bestWinrate?.winRate ?? 0}%` },
    { label: "Mais Abates", value: stats.mostKills?.username, extra: `${stats.mostKills?.totalKills ?? 0} kills` },
    { label: "Mais Mortes", value: stats.mostDeaths?.username, extra: `${stats.mostDeaths?.totalDeaths ?? 0} deaths` },
    { label: "Maior PDL", value: stats.highestPdl?.username, extra: `${stats.highestPdl?.totalPdl ?? 0} pdl` }
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-3xl border border-[#C89B3C]/30 bg-[#0A1428] p-5 shadow-sm ring-1 ring-[#C89B3C]/10"
        >
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#C8AA6E]">
            {card.label}
          </div>
          <div className="mt-3 truncate text-lg font-bold text-[#F0E6D2]">
            {card.value || "-"}
          </div>
          <div className="mt-1 text-sm text-[#A09B8C]">
            {card.extra}
          </div>
        </div>
      ))}
    </div>
  )
}

function PlayerHistory({ username }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  useEffect(() => {
    if (!username) return

    async function load() {
      try {
        setLoading(true)
        setError("")
        const data = await getPlayerMatches(username)
        setItems(data.matches || [])
      } catch {
        setError("Erro ao buscar histórico do jogador")
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [username])

  if (!username) return null
  if (loading) return <Loading />
  if (error) return <ErrorState message={error} />

  return (
    <div className="rounded-3xl border border-[#C89B3C]/30 bg-[#0A1428] p-5 shadow-sm ring-1 ring-[#C89B3C]/10">
      <div className="mb-5">
        <div className="text-lg font-bold text-[#F0E6D2]">Histórico de {username}</div>
        <div className="text-sm text-[#A09B8C]">Últimas partidas do jogador</div>
      </div>

      <div className="space-y-3">
        {items.map((match) => (
          <div
            key={`${match.matchId}-${match.ordem}`}
            className="rounded-2xl border border-[#C89B3C]/20 bg-[#091428] p-4"
          >
            <div className="font-semibold text-[#F0E6D2]">{match.matchId}</div>
            <div className="mt-1 text-sm text-[#C8AA6E]">
              {match.date} • {match.role} • {match.champion}
            </div>
            <div className="mt-2 text-sm text-[#A09B8C]">
              {match.kda} • {match.kdaRatio}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  const [players, setPlayers] = useState([])
  const [matches, setMatches] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [query, setQuery] = useState("")
  const [selectedMatch, setSelectedMatch] = useState(null)
  const [selectedPlayer, setSelectedPlayer] = useState("")

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        setError("")
        const [playersData, matchesData, statsData] = await Promise.all([
          getPlayers(),
          getMatches(),
          getStats()
        ])

        setPlayers(playersData)
        setMatches(matchesData.matches || [])
        setStats(statsData)
        setSelectedMatch((matchesData.matches || [])[0] || null)
      } catch {
        setError("Erro ao carregar dados do sistema")
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [])

  const filteredPlayers = useMemo(() => {
    const term = query.trim().toLowerCase()
    if (!term) return players
    return players.filter((player) => player.username.toLowerCase().includes(term))
  }, [players, query])

  if (loading) return <Loading />
  if (error) {
    return (
      <div className="mx-auto max-w-7xl p-6">
        <ErrorState message={error} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#091428]">
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-8">
        <Header stats={stats} />
        <Leaders stats={stats} />

        <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            <SectionTitle
              icon={Users}
              title="Ranking de jogadores"
              subtitle="Tabela geral com estatísticas acumuladas"
            />

            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C8AA6E]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar jogador"
                className="h-12 w-full rounded-2xl border border-[#C89B3C]/30 bg-[#0A1428] pl-11 pr-4 text-[#F0E6D2] placeholder-[#C8AA6E] outline-none ring-1 ring-[#C89B3C]/10"
              />
            </div>

            <PlayersTable
              players={filteredPlayers}
              selectedPlayer={selectedPlayer}
              onSelectPlayer={setSelectedPlayer}
            />
          </div>

          <div className="space-y-5">
            <SectionTitle
              icon={Trophy}
              title="Partidas"
              subtitle="Selecione uma partida para ver os dois times"
            />

            <div className="space-y-4">
              {matches.map((match) => (
                <MatchCard key={match.id} match={match} onOpen={setSelectedMatch} />
              ))}
            </div>
          </div>
        </div>

        {selectedMatch && (
          <div className="space-y-6">
            <SectionTitle
              icon={Shield}
              title={`Detalhes da partida ${selectedMatch.id}`}
              subtitle={`Dia ${selectedMatch.dayNumber} • ${selectedMatch.date}`}
            />
            <div className="grid gap-6 xl:grid-cols-2">
              <TeamTable title="Winning Team" players={selectedMatch.winningTeam} winner />
              <TeamTable title="Losing Team" players={selectedMatch.losingTeam} winner={false} />
            </div>
          </div>
        )}

        <PlayerCompare players={players} />
        <PlayerHistory username={selectedPlayer} />
      </div>
    </div>
  )
}