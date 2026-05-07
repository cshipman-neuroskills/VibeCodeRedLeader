import { z } from "zod"

// Add an entry here for every environment variable your app needs.
// Variables prefixed with NEXT_PUBLIC_ are exposed to the browser — never
// put secrets there. Everything else is server-only.
//
// On Replit: add values in the Secrets pane (lock icon in the sidebar).
// Locally:   create a .env.local file in the project root.
//
// Example:
//   const EnvSchema = z.object({
//     OPENAI_API_KEY: z.string().min(1),
//     NEXT_PUBLIC_APP_URL: z.string().url(),
//   })

const EnvSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
})

export const env = EnvSchema.parse(process.env)
