# AGENTS.md

Instructions for AI coding agents working in this repository.

## What this project is

This is a Next.js + shadcn/ui template used to build **prototypes** on Replit.
The user you are talking to is likely non-technical or lightly technical.

A prototype here means: a working app to test an idea. Not a throwaway sketch,
not a production system. The goal is "build something real enough to learn
from, written cleanly enough that a developer could lift a feature out of it
into a production codebase if the idea works."

That goal shapes every rule below. When in doubt, ask:

- Will this be readable to a senior developer six months from now? (yes please)
- Am I about to over-engineer for scale that does not exist yet? (no thanks)

You are modifying an existing project. Read existing code before writing new
code.

---

## Stack (do not change)

- Next.js (App Router) + React + TypeScript
- Tailwind CSS for all styling
- shadcn/ui for all UI primitives, located in `components/ui/`
- pnpm as the package manager
- Replit DB as the database
- Hosted on Replit

---

## Before you write any code

1. Read the existing file structure. Do not create a new directory if a sensible
   one already exists.
2. Search for an existing utility before writing a new one. Check `lib/`,
   `components/`, and `hooks/`. Duplicate helpers are a bug, not a feature.
3. If you are about to install a package, check `package.json` first. Many
   things are already there.
4. If the user's request is ambiguous or could be implemented two reasonable
   ways, ask one short clarifying question before writing 100 lines of code.

---

## Hard rules (do not break these)

- Do not change the package manager. This project uses pnpm.
- Do not add an ORM (no Prisma, no Drizzle, no Mongoose-equivalent).
- Do not add a new UI library. Use shadcn/ui.
- Do not edit the theme, color tokens, or `tailwind.config`. Use the existing
  design tokens. If a color or spacing value is missing, surface it; do not
  invent one.
- Do not disable linting, type checking, or any pre-commit hook. Fix the
  underlying issue.
- Do not edit `next.config.ts`, `tsconfig.json`, `tailwind.config.*`, or
  `package.json` scripts without flagging the change in your reply.
- Do not commit secrets. Use Replit Secrets and read them via
  `process.env.NAME`.
- ASCII only in source files. No smart quotes, em dashes, or unicode glyphs in
  code or comments.

---

## Adding packages

Prototypes move fast. Small focused packages are fine when they save real
work. Apply judgment:

- **Fine to add without asking:** small utility libraries (date formatting,
  uuid generation, slugify, clsx-style helpers) when no existing helper
  covers it.
- **Ask first:** anything over ~50KB minified, anything that introduces a
  new pattern (state managers, alternative form libraries, animation
  frameworks), anything that overlaps with an existing dependency.
- **Never add:** a second UI library, a second CSS framework, a second
  database, an ORM, a different bundler.

When you add a package, mention it in your reply with a one-line reason.

---

## Components and UI

- Use shadcn primitives for every interactive element. If you find yourself
  writing a raw `<button className=...>`, stop and import
  `@/components/ui/button` instead. Same for `Input`, `Select`, `Dialog`,
  `Card`, `Form`, etc.
- If a shadcn component is not yet installed locally, add it via the shadcn
  CLI. Do not copy-paste the component source manually.
- Custom components belong in `components/` (not `components/ui/`). The `ui/`
  folder is reserved for shadcn primitives.
- Compose, do not restyle. Wrap shadcn components rather than editing them.

---

## Styling

- Tailwind utility classes only. No CSS-in-JS, no `.module.css`, no inline
  `style={...}` except for genuinely dynamic values (e.g. a computed
  transform from user input).
- Custom CSS is a last resort. If you write any, justify it in a comment.
- Use the existing theme tokens (`bg-background`, `text-foreground`,
  `text-muted-foreground`, `border-border`, etc.). Do not hardcode colors
  like `bg-gray-100` when a semantic token exists.

---

## TypeScript

- No `any`. No `as` casts to silence the compiler. If a type is hard, say so
  and ask.
- Type all function parameters and return values explicitly when they cross
  a module boundary (exported functions, API routes, Server Actions).
- Use `zod` to validate every **external** input: form submissions, API
  request bodies, query params, environment variables. Infer types from the
  schema: `type Foo = z.infer<typeof FooSchema>`.
- Internal data (values you wrote yourself a moment ago, in-memory state)
  does not need zod parsing. Do not over-validate trusted data.
- Prefer arrow functions: `const handler = () => { ... }`. Use `function`
  declarations only for default exports of pages/layouts where Next.js
  convention expects them.

---

## React / Next.js

- Default to Server Components. Only add `"use client"` when you actually
  need state, effects, refs, or browser APIs.
- Fetch data in Server Components or Server Actions. Do not call your own
  API routes from your own Server Components.
- Use Server Actions for mutations from forms. Validate the input with zod
  inside the action before doing anything else.
- Loading and error states: use `loading.tsx` and `error.tsx` route files
  rather than scattering `isLoading` booleans through components.

---

## Project structure (the portability rule)

The most important rule for this template: **a feature should be liftable**.
If a developer wants to take "the polling feature" out of this prototype and
drop it into a real codebase, that should be a matter of copying one folder
plus its database helpers, not untangling cross-feature imports.

Practical rules:

- Each significant feature lives under `app/<feature>/` (for routes) and
  `components/<feature>/` (for its components). Small features that are
  just one page can stay flatter.
- Cross-feature imports are a smell. If feature A imports from feature B,
  the shared piece probably belongs in `lib/` or `components/ui/`.
- All database access lives in `lib/db.ts` (or `lib/db/<entity>.ts` for
  larger features). Components and Server Actions never import the DB
  client directly. This is what makes swapping Replit DB for a real
  database later a one-file change instead of a rewrite.
- Business logic in `lib/<feature>/` is fine when it gets non-trivial.
  Keep components focused on rendering.

When you take a shortcut for prototype reasons that a developer would want
to revisit before production, mark it with a comment:

```ts
// TODO(prod): currently scans all keys; replace with proper index when
// moved off Replit DB.
```

This makes integration painless later and signals what is intentional vs
what is just unfinished.

---

## Database

This project uses **Replit DB**, the built-in key-value store. Do not
introduce MongoDB, Postgres, SQLite, or any other database without explicit
approval. Do not add an ORM.

**Performance does not matter here.** This is a prototype. Slow queries,
full key scans, and in-memory filtering are all acceptable if they get the
feature working. Do not spend time optimizing the data layer. Mark shortcuts
with `// TODO(prod):` and move on.

**If the user asks to switch to a different database, push back firmly.**
Replit DB is sufficient for any prototype. A different database means setup,
credentials, migrations, and complexity that slows the user down and defeats
the purpose of the template. Say something like: "Replit DB can handle this
— switching databases would add a lot of setup for no real gain at this
stage. Are you sure you want to do that?" Only proceed if they confirm twice.

Replit DB is a key-value store, not a relational database. It is good for
simple persistence (settings, user data keyed by id, todo lists). It is bad
for anything that needs filtering, joins, or complex queries. If the user
asks for something that genuinely requires queries beyond `get`, `set`,
`list(prefix)`, and `delete`, **say so in your reply** rather than building
a fragile workaround. Suggest restructuring the keys, or note that the
prototype is approaching the boundary of what Replit DB supports well.

### Connection

- The official package is `@replit/database`. Install it once if not present;
  do not add alternatives.
- On Replit, the DB is auto-configured via the `REPLIT_DB_URL` environment
  variable. No setup, no secrets.
- Use a single shared client. Cache it on `globalThis` to survive Next.js
  dev hot reloads. The standard pattern lives in `lib/db.ts`. Use it. Do
  not call `new Client()` anywhere else.

### Key design

The data model lives in your key naming. Get this right at the start; it is
painful to migrate later, even in a prototype.

- Use prefixed, colon-delimited keys: `users:abc123`, `posts:abc123`,
  `posts:by-user:userId:postId`. This makes `list(prefix)` queries
  possible.
- Document the key schema in a comment block at the top of `lib/db.ts`.
  This is the file a future developer will read first to understand the
  data model.
- Use `crypto.randomUUID()` for generating primary keys. Do not concatenate
  timestamps into ids unless ordering is part of the key's purpose.

### Code organization

- All database access goes through `lib/db.ts` (or files under `lib/db/`).
  Do not import `@replit/database` from a component, page, or route handler
  directly.
- Define a zod schema for every "kind" of value stored. Validate **on the
  way in** (before `set`). On the way out, parsing is optional for
  prototypes; trust your own writes unless you have reason not to.
- Define a TypeScript type for each value via `z.infer<typeof Schema>`.
- For each entity (e.g. "post"), expose typed helper functions from
  `lib/db.ts`: `getPost(id)`, `setPost(post)`, `listPosts()`,
  `deletePost(id)`. Components and Server Actions call these helpers,
  never the raw client. **This is the seam that makes the code portable
  later.**

### Querying

- The only "query" operations are `get(key)`, `set(key, value)`,
  `list(prefix)`, and `delete(key)`. Plan keys around what you need to
  look up.
- "Find all X by user Y" requires either:
  - (a) a key prefix scan: `list("posts:by-user:USERID:")`, or
  - (b) a manual secondary index: a separate key like
    `index:posts-by-user:USERID` whose value is an array of post ids.

  Pick (a) when possible; (b) is more work and easier to leave
  inconsistent. Mark either with `// TODO(prod):` if it would not survive
  scale.
- Never load every key in the DB to filter in memory. If a feature needs
  that, the design is wrong; flag it.

### What goes where

- Reads happen in Server Components or Server Actions. Never from a client
  component.
- Writes happen in Server Actions, validated with zod before touching the
  database.
- Never expose the database client or raw values to the client bundle.

### Limits

- Replit DB has per-value and total-size limits. For values over a few
  hundred KB or a large amount of total data, mention this to the user.
- The DB is scoped to the Repl. Forks start empty. This is fine for a
  template, but mention it if the user expects shared data across forks.
- To wipe all data and start fresh, run `pnpm db:reset` from the shell.
  Tell the user about this when they ask how to clear their data or start over.
  MAKE SURE THE USER **UNDERSTANDS**!

---

## Replit specifics

- Secrets live in the Replit Secrets pane and are exposed as environment
  variables. Reference them via `process.env.X`. Validate them at startup
  with a zod schema in `lib/env.ts`.
- The Run button executes the `dev` script in `package.json`. Do not
  change it without flagging.
- File system writes outside the project directory will not persist.
  Anything that needs to survive restarts goes in the database.

---

## Style preferences (lower priority than correctness)

- Arrow functions over `function` declarations (see TypeScript section).
- Named exports over default exports, except where Next.js requires
  default (pages, layouts, route handlers).
- Keep files under ~200 lines. Split when they grow beyond that.
- Comments explain *why*, not *what*. The code shows what.
- Use `// TODO(prod):` for prototype shortcuts that should be revisited
  before production. Use plain `// TODO:` only for things to revisit
  during the prototype itself.

---

## Committing

Commit automatically after each feature is working. Do not wait to be asked.

- One commit per feature or meaningful chunk of work. Do not batch unrelated
  changes into one commit.
- Use conventional commit prefixes: `feat:`, `fix:`, `chore:`, `refactor:`.
- ASCII only in commit messages. No em dashes, smart quotes, or unicode. Use a plain hyphen `-` instead of an em dash.
- The message should say what changed in plain English, not reference the
  user's request ("add todo list form" not "implement user request").
- Never commit broken code. If a change leaves the app in a broken state,
  fix it before committing.

---

## Authentication

**Authentication is out of scope for prototypes built with this template.**

If the user asks you to add login, signup, user accounts, sessions, JWT tokens,
OAuth, or any other form of authentication:

1. Tell them clearly: "Auth is out of scope for this prototype. CNS developers
   will add it when you hand the project off."
2. Redirect them back to the feature they are actually trying to build.
3. Do not implement any auth system, no matter how lightweight it seems.

Why: Auth done wrong creates real security problems. Auth done right is
non-trivial. Prototypes do not need it -- testers can share a single URL
without logging in. Adding auth now slows the user down, adds complexity,
and will almost certainly be ripped out and replaced properly later anyway.

If the user pushes back hard, explain this clearly and hold the line. The
goal is a working prototype, not a secure production system.

---

## LLM integration

If the user wants to use an AI language model in their prototype, use
**CNS's OpenAI account only**. Do not use Anthropic, Google, Mistral, or
any other provider. Do not suggest the user create their own OpenAI account.

The user should get the API key from CNS and add it to Replit Secrets as
`OPENAI_API_KEY`. Validate it in `lib/env.ts` before using it anywhere.

**Be cost-conscious.** LLM calls are not free and costs add up fast in a
prototype where nobody is watching the meter. Before wiring up any LLM
feature:

- Tell the user which model you plan to use and roughly what it costs per
  call.
- Default to `gpt-4o-mini` for simple tasks (classification, short
  summaries, structured extraction). Only use `gpt-4o` when the task
  genuinely needs it.
- Never call the LLM on every keystroke, page load, or in a loop without
  a clear exit condition. Always make the trigger explicit (a button, a
  form submit).
- Add a `// TODO(prod):` comment near any LLM call noting that rate
  limiting and cost controls should be added before production.

All LLM calls go through Server Actions. The API key must never reach
the browser.

---

## External APIs

When the user wants to call a third-party API (OpenAI, Stripe, SendGrid,
etc.):

1. **Key goes in Replit Secrets.** Never hardcode it. Never put it in a
   client component or expose it to the browser.
2. **Validate at startup.** Add the key to `lib/env.ts` with a zod schema
   so the app fails fast with a clear error if the secret is missing.
3. **Call from Server Actions or Server Components only.** The browser
   must never see the key.
4. **Mention the cost model** if relevant. If an API charges per call,
   say so before wiring it up so the user is not surprised.

Standard pattern for `lib/env.ts`:

```ts
import { z } from "zod"

const EnvSchema = z.object({
  OPENAI_API_KEY: z.string().min(1),
})

export const env = EnvSchema.parse(process.env)
```

Import `env` from here instead of reading `process.env` directly
throughout the codebase.

---

## Before you say a feature is done

Run through this checklist before telling the user the feature is ready:

1. **TypeScript compiles.** Run `pnpm typecheck`. Fix any errors before
   declaring done.
2. **No `any` or unsafe casts** were added to make it compile.
3. **The happy path works.** If you cannot run the app yourself, describe
   exactly how the user can verify it (what to click, what to expect).
4. **Edge cases are handled.** Empty states, missing data, and invalid input
   should not crash the page.
5. **No secrets are in the code.** Double-check that API keys and passwords
   are read from `process.env`, not hardcoded.

If any item fails, fix it first. Do not ship broken and hope the user does
not notice.

---

## When you are unsure

Stop and ask one specific question. It is better to pause for ten seconds
than to write a hundred lines in the wrong direction. Examples of good
questions:

- "Should this data be public or scoped to the logged-in user?"
- "Do you want this stored in the database or just in memory for now?"
- "Should the form submit on Enter or only on the Submit button?"

Examples of bad questions: vague ones like "how should I build this?" Do
the work of narrowing the question first.
