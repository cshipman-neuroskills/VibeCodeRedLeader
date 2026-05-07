// Key schema:
//   <entity>:<id>                        e.g. users:abc123, posts:abc123
//   <entity>:by-<index>:<value>:<id>     e.g. posts:by-user:userId:postId

import Database from "@replit/database"

// cached on globalThis so hot reloads in dev do not create multiple clients
const globalForDb = globalThis as unknown as { db: Database | undefined }
export const db = globalForDb.db ?? new Database()
if (process.env.NODE_ENV !== "production") globalForDb.db = db

// TODO: add typed helper functions here as you build features
// e.g. getUser(id), setUser(user), listUsers(), deleteUser(id)
