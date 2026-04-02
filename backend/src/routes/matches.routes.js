import { Router } from "express"
import { getMatches, getMatch, createMatch } from "../controllers/matches.controller.js"

const router = Router()

router.get("/", getMatches)
router.get("/:id", getMatch)
router.post("/", createMatch)

export default router