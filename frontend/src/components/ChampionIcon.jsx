import { useState } from "react"

const VERSION = "14.24.1"

const championMap = {
  "K'Sante": "KSante",
  "Miss Fortune": "MissFortune",
  "Lee Sin": "LeeSin",
  "Tahm Kench": "TahmKench",
  "Dr. Mundo": "DrMundo",
  "Aurelion Sol": "AurelionSol",
  "Twisted Fate": "TwistedFate",
  "Xin Zhao": "XinZhao",
  "Jarvan IV": "JarvanIV",
  "Master Yi": "MasterYi",
  "Kog'Maw": "KogMaw",
  "Cho'Gath": "Chogath",
  "Vel'Koz": "Velkoz",
  LeBlanc: "Leblanc",
  Wukong: "MonkeyKing",
  "Renata Glasc": "Renata",
  Nunu: "Nunu",
  Fiddlesticks: "FiddleSticks"
}

function normalizeChampion(name) {
  if (championMap[name]) return championMap[name]
  return String(name || "").replace(/['\s.]/g, "")
}

export default function ChampionIcon({ champion }) {
  const [error, setError] = useState(false)

  if (error) {
    return (
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-200 text-sm font-bold text-zinc-700">
        {String(champion || "?").slice(0, 1)}
      </div>
    )
  }

  return (
    <img
      src={`https://ddragon.leagueoflegends.com/cdn/${VERSION}/img/champion/${normalizeChampion(champion)}.png`}
      alt={champion}
      title={champion}
      className="h-11 w-11 rounded-xl object-cover ring-1 ring-black/10"
      onError={() => setError(true)}
    />
  )
}