// Local mock of the Replit DB HTTP API.
// The @replit/database client talks to REPLIT_DB_URL over HTTP, so this
// server reimplements the same endpoints to allow offline development.
//
// API surface:
//   GET  /{key}          - return stored value (404 if missing)
//   POST /               - set key=value (URL-form-encoded body)
//   DELETE /{key}        - delete key
//   GET  /?prefix={p}    - return newline-delimited keys matching prefix
//
// Data is persisted to /db/data/db.json via a Docker named volume.

import http from "node:http"
import fs from "node:fs"
import path from "node:path"

const DATA_FILE = "/db/data/db.json"
const PORT = 3001

fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true })

const load = () => {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"))
  } catch {
    return {}
  }
}

const save = (data) => fs.writeFileSync(DATA_FILE, JSON.stringify(data))

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`)
  const key = decodeURIComponent(url.pathname.slice(1))
  const db = load()

  if (req.method === "GET") {
    if (key) {
      if (key in db) {
        res.writeHead(200)
        res.end(db[key])
      } else {
        res.writeHead(404)
        res.end("")
      }
    } else {
      const prefix = url.searchParams.get("prefix") ?? ""
      const keys = Object.keys(db).filter((k) => k.startsWith(prefix))
      res.writeHead(200)
      res.end(keys.join("\n"))
    }
    return
  }

  if (req.method === "POST") {
    let body = ""
    req.on("data", (chunk) => {
      body += chunk
    })
    req.on("end", () => {
      const params = new URLSearchParams(body)
      for (const [k, v] of params.entries()) {
        db[k] = v
      }
      save(db)
      res.writeHead(204)
      res.end()
    })
    return
  }

  if (req.method === "DELETE") {
    delete db[key]
    save(db)
    res.writeHead(204)
    res.end()
    return
  }

  res.writeHead(405)
  res.end()
})

server.listen(PORT, () => {
  console.log(`Replit DB mock listening on :${PORT}`)
})
