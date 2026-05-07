import Database from "@replit/database"
import readline from "node:readline"

const db = new Database()

const keys = await db.list()

if (keys.length === 0) {
  console.log("Database is already empty.")
  process.exit(0)
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout })

console.log(`\nThis will permanently delete all ${keys.length} key(s) from the database.`)
console.log("This cannot be undone.\n")

rl.question("Type YES to confirm: ", async (answer) => {
  rl.close()

  if (answer.trim() !== "YES") {
    console.log("Cancelled. Nothing was deleted.")
    process.exit(0)
  }

  console.log("Deleting...")
  await Promise.all(keys.map((key) => db.delete(key)))
  console.log("Done. Database cleared.")
})
