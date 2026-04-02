import { Router } from "express"
import {
    createTournamentProvider,
    createTournament,
    createTournamentCodes,
    receiveTournamentCallback,
    importMatchFromCallback,
    getLobbyEvents,
    getCodeResult
} from "../controllers/riot.controller.js"

const router = Router()

router.post("/provider", createTournamentProvider)
router.post("/tournament", createTournament)
router.post("/codes", createTournamentCodes)
router.post("/callback", receiveTournamentCallback)
router.post("/import-last-callback", importMatchFromCallback)
router.get("/lobby-events/:code", getLobbyEvents)
router.get("/code-result/:code", getCodeResult)

export default router