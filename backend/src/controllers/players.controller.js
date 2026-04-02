import * as service from "../services/players.service.js"

export function getPlayers(req, res) {
    res.json(service.getAll())
}

export function getStats(req, res) {
    res.json(service.getStats())
}

export function getPlayer(req, res) {
    const player = service.getByUsername(req.params.username)

    if (!player) {
        return res.status(404).json({ message: "not found" })
    }

    res.json(player)
}

export function getPlayerMatches(req, res) {
    res.json(service.getMatches(req.params.username))
}