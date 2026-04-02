import * as riotService from "../services/riot.service.js"

export async function createTournamentProvider(req, res) {
    try {
        const data = await riotService.createProvider(req.body)
        res.status(201).json(data)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export async function createTournament(req, res) {
    try {
        const data = await riotService.createTournament(req.body)
        res.status(201).json(data)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export async function createTournamentCodes(req, res) {
    try {
        const data = await riotService.createCodes(req.body)
        res.status(201).json(data)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export function receiveTournamentCallback(req, res) {
    try {
        ensureCallbackStore()
        const callbacks = read(CALLBACK_FILE)
        callbacks.unshift({ receivedAt: new Date().toISOString(), payload: req.body })
        write(CALLBACK_FILE, callbacks)
        res.status(200).json({ ok: true })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export async function importMatchFromCallback(req, res) {
    try {
        ensureCallbackStore()
        const callbacks = read(CALLBACK_FILE)
        const latest = callbacks[0]

        if (!latest ? .payload ? .gameId || !latest ? .payload ? .region) {
            return res.status(400).json({ message: "Nenhum callback válido encontrado" })
        }

        const match = await riotService.fetchMatchFromTournamentGameId(latest.payload)
        const transformed = riotService.transformMatchToNanade(match)
        const created = matchesService.create(transformed)

        res.status(201).json({ callback: latest.payload, savedMatch: created })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export async function getLobbyEvents(req, res) {
    try {
        const data = await riotService.getLobbyEvents(req.params.code)
        res.json(data)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

export async function getCodeResult(req, res) {
    try {
        const data = await riotService.getCodeResult(req.params.code)
        res.json(data)
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}