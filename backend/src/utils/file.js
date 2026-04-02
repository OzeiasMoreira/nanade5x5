import fs from "fs"

export function read(file) {
    return JSON.parse(fs.readFileSync(file, "utf-8"))
}

export function write(file, data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2))
}