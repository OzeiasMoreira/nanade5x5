import { Router } from "express"
import { getPlayers, getStats, getPlayer, getPlayerMatches } from "../controllers/players.controller.js"

const router = Router()

router.get("/", getPlayers)
router.get("/stats", getStats)
router.get("/:username", getPlayer)
router.get("/:username/matches", getPlayerMatches)

export default router