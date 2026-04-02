import { read } from "../utils/file.js"

const FILE = "src/data/matches.json"

export const getAll = () => {
    const matches = read(FILE)
    const map = {}

    matches.forEach(match => {
        [...match.winningTeam, ...match.losingTeam].forEach(p => {
            if (!map[p.username]) {
                map[p.username] = {
                    username: p.username,
                    totalGames: 0,
                    wins: 0,
                    losses: 0
                }
            }

            map[p.username].totalGames++
                p.win ? map[p.username].wins++ : map[p.username].losses++
        })
    })

    return Object.values(map).map(p => ({
        ...p,
        winRate: ((p.wins / p.totalGames) * 100).toFixed(0)
    }))
}

export const getByUsername = (username) =>
    getAll().find(p => p.username === username)

export const getMatches = (username) => {
    const matches = read(FILE)

    return matches.map(m => {
        const player = [...m.winningTeam, ...m.losingTeam]
            .find(p => p.username === username)

        if (!player) return null

        return {
            matchId: m.id,
            ...player
        }
    }).filter(Boolean)
}

export const getStats = () => {
    const players = getAll()

    return {
        mostGames: players.sort((a, b) => b.totalGames - a.totalGames)[0],
        bestWinrate: players.sort((a, b) => b.winRate - a.winRate)[0]
    }
}