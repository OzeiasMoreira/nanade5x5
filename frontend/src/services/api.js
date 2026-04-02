const API_URL = "http://localhost:3000/api"

async function request(path) {
    const response = await fetch(`${API_URL}${path}`)
    if (!response.ok) {
        throw new Error("Erro ao buscar dados do backend")
    }
    return response.json()
}

export function getPlayers() {
    return request("/players")
}

export function getMatches() {
    return request("/matches")
}

export function getStats() {
    return request("/players/stats")
}

export function getPlayerMatches(username) {
    return request(`/players/${encodeURIComponent(username)}/matches`)
}