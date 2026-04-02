import * as service from "../services/matches.service.js"

export function getMatches(req, res) {
    res.json(service.getAll())
}

export function getMatch(req, res) {
    const match = service.getById(req.params.id)

    if (!match) {
        return res.status(404).json({ message: "not found" })
    }

    res.json(match)
}

export function createMatch(req, res) {
    const match = service.create(req.body)
    res.status(201).json(match)
}