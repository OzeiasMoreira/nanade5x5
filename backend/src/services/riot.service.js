const RIOT_API_KEY = process.env.RIOT_API_KEY

const query = new URLSearchParams({
    tournamentId: String(tournamentId),
    count: String(count)
})

const url = `https://${RIOT_TOURNAMENT_REGION}.api.riotgames.com/lol/tournament/v5/codes?${query.toString()}`
const body = JSON.stringify({ mapType, pickType, teamSize, spectatorType, metadata })
const codes = await riotFetch(url, { method: "POST", body })
return { tournamentId, codes }
}

export async function getLobbyEvents(code) {
    const url = `https://${RIOT_TOURNAMENT_REGION}.api.riotgames.com/lol/tournament/v5/lobby-events/by-code/${encodeURIComponent(code)}`
    return riotFetch(url)
}

export async function getCodeResult(code) {
    const url = `https://${RIOT_TOURNAMENT_REGION}.api.riotgames.com/lol/tournament/v5/games/by-code/${encodeURIComponent(code)}`
    return riotFetch(url)
}

export async function fetchMatchFromTournamentGameId(callbackPayload) {
    const platformGameId = `${callbackPayload.region}_${callbackPayload.gameId}`
    const url = `https://${RIOT_MATCH_REGION}.api.riotgames.com/lol/match/v5/matches/${platformGameId}`
    return riotFetch(url)
}

function inferRole(participant) {
    const role = participant.teamPosition || participant.individualPosition || participant.lane || participant.role
    if (role === "JUNGLE") return "JG"
    if (role === "MIDDLE") return "MID"
    if (role === "BOTTOM") return "ADC"
    if (role === "UTILITY") return "SUP"
    if (role === "TOP") return "TOP"
    return role || "-"
}

function toPlayer(participant, ordem, win) {
    return {
        username: participant.riotIdGameName || participant.summonerName || participant.puuid,
        fullName: participant.riotIdGameName || participant.summonerName || participant.puuid,
        champion: participant.championName,
        role: inferRole(participant),
        kills: participant.kills,
        deaths: participant.deaths,
        assists: participant.assists,
        pdl: win ? 0 : 0,
        ordem,
        win
    }
}

export function transformMatchToNanade(match) {
    const info = match.info
    const metadata = match.metadata
    const participants = info.participants || []

    const blue = participants.filter(p => p.teamId === 100)
    const red = participants.filter(p => p.teamId === 200)
    const blueWon = blue[0] ? .win === true

    const winningRaw = blueWon ? blue : red
    const losingRaw = blueWon ? red : blue

    return {
        id: metadata.matchId,
        date: new Date(info.gameEndTimestamp || Date.now()).toLocaleDateString("pt-BR"),
        dayNumber: 1,
        winningTeam: winningRaw.map((p, index) => toPlayer(p, index + 1, true)),
        losingTeam: losingRaw.map((p, index) => toPlayer(p, index + 6, false))
    }
}