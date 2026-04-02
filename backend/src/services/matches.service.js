import { read, write } from "../utils/file.js"

const FILE = "src/data/matches.json"

export const getAll = () => {
    const matches = read(FILE)
    return {
        total: matches.length,
        page: 1,
        pageSize: matches.length,
        matches
    }
}

export const getById = (id) => read(FILE).find(m => m.id === id)

export const create = (match) => {
    const data = read(FILE)
    const exists = data.find(item => item.id === match.id)
    if (exists) throw new Error("Partida já existe")
    data.unshift(match)
    write(FILE, data)
    return match
}