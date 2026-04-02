import express from "express"
import cors from "cors"
import playersRoutes from "./routes/players.routes.js"
import matchesRoutes from "./routes/matches.routes.js"
import riotRoutes from "./routes/riot.routes.js"

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/players", playersRoutes)
app.use("/api/matches", matchesRoutes)
app.use("/api/riot", riotRoutes)

export default app