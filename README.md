# Prototype Starter

A Next.js + shadcn/ui template designed for building **prototypes** on Replit
by talking to an AI. You do not need to be a programmer. You do need to be
clear about what you want.

This template is for trying out ideas. The goal is to build something real
enough to test with people, written cleanly enough that if the idea works, a
developer can lift the useful parts into a production codebase. It is not for
building production apps yourself - the right move when a prototype starts to
get serious is to hand it off, not to harden it.

**A note on login and user accounts:** Authentication is out of scope for
prototypes built with this template. Do not ask the AI to add login, signup,
or user accounts. Your testers can share a single link without logging in.
CNS developers will add proper auth when the project gets handed off.

This README will teach you:

1. How to create your project from this template.
2. What Replit is and how to use it.
3. How to talk to the AI agent so you actually get what you wanted.
4. Prompt patterns that work.
5. What to do when something breaks.
6. What is in this template.
7. How the database works.
8. How to hand off to a developer.
9. How to use AI features in your prototype.
10. How to deploy your app.

---

## Getting started: create your project from this template

1. Go to the template on GitHub and click the green **Use this template** button,
   then choose **Create a new repository**.
2. Pick an owner, `neuroskills-vibe-team` (do *not* select your personal github account) give the
   repo a name, and choose `internal`. Click **Create repository**. DO
3. Open [Replit](https://replit.com) and click **Create Repl**.
4. Choose **Import from GitHub**, paste in your new repo URL, and click **Import**.
5. Once the import finishes, press the **Run** button. Replit installs
   everything automatically and opens a preview of the running app.
6. You are ready. Start talking to the AI in the chat panel to build your idea.

> **Name it what it does.** Call it something descriptive like
> `patient-intake-form` or `shift-scheduling-tool` — not a codename or
> something abstract. If you are not sure what to call it, ask the AI:
> "What should I name this repo based on what I want to build?"

---

## Part 1: What is Replit?

Replit is a website where your project lives, runs, and can be shared with
others. Everything happens in your browser. You do not install anything on
your computer.

When you fork this template, you get your own copy of the project. From there,
you will use four things:

- **The Editor.** The middle of the screen where files are listed and code is
  shown. You will mostly not touch this directly. You will tell the AI to.
- **The Run button.** Top of the screen. Pressing it starts your app. A
  preview window opens to the right showing the running site.
- **The AI Agent / Assistant panel.** This is where you do the actual vibe
  coding. You type what you want; the AI changes the code.
- **The Secrets pane.** Sidebar, lock icon. This is where you store passwords,
  API keys, and database URLs. Never put these in regular code.

Optional but useful:

- **The Shell.** Sidebar, terminal icon. A place to run commands. You will
  rarely need this; the AI handles most of it.
- **Deployments.** Sidebar, rocket icon. When your app is ready to share with
  the world, you deploy it from here. Replit gives you a public URL.

---

## Part 2: How to vibe code effectively

Vibe coding is not magic. The AI is good but it is not psychic. Your job is
to describe what you want clearly and to notice when it goes wrong.

### Rule 1: Say what you want, not how to build it

Bad: "Add a useState hook with a boolean and toggle it on click."

Good: "I want a button that, when clicked, shows or hides a panel with the
user's profile info."

The AI knows the *how*. You provide the *what*.

### Rule 2: One thing at a time

Bad: "Build me a login page, a dashboard, a settings page, and connect it
all to a database."

Good: "Let's start with the login page. Just email and password, no signup
yet. Use the shadcn Form and Input components."

Big requests produce big messes. Small requests produce small, fixable
problems.

### Rule 3: Be specific about what you have, what you want, and what you do not want

A useful prompt has three parts:

```
Right now: [what is on the screen / what the code does today]
I want:    [what should be true after the change]
Avoid:     [anything you do not want changed or added]
```

Example:

```
Right now: The home page just shows "Hello world."
I want:    A landing page with a hero section, a headline, a subheadline,
           and a "Get Started" button that links to /signup.
Avoid:     Adding any new packages. Use the shadcn Button.
```

### Rule 4: When the AI offers a choice, pick one

If the AI asks "do you want this stored in the database or just in memory?",
do not say "whatever you think." Pick one. If you do not understand the
question, ask the AI to explain the trade-off in plain English, then pick.

### Rule 5: Try the change before asking for the next one

After the AI makes a change, click Run (or wait for the preview to refresh)
and actually try the thing. This is not formal testing - just "does the
button do what I asked." If you stack five changes on top of each other
without trying any of them, and something is broken, you will not know
which change broke it.

### Rule 6: Read the AI's summary before saying "yes"

When the AI proposes a change, it usually summarizes what it is about to do.
Read that summary. If it says it is going to install three new libraries and
restructure your folders, that is a sign to slow down and ask why.

### Rule 7: Commit when something works

Replit auto-saves your files, but Git commits are checkpoints you can roll
back to. The AI can do this for you: "Commit the current changes with a
message describing what we just built." Commit when a feature works, not
on a schedule. If something breaks badly later, you can reset to the last
commit and try again.

---

## Part 3: Prompt patterns that work

Copy these and fill in the blanks.

**Adding a feature:**

```
Add a [feature] to the [page/component].
It should [behavior].
Use shadcn components.
Do not add new packages without asking.
```

**Fixing a bug:**

```
When I [action], I expect [expected result], but instead [actual result].
The error in the console is: [paste the error].
Find the cause and fix it. Do not change anything unrelated.
```

**Styling:**

```
Make the [thing] look [description, e.g. "more spacious", "more compact",
"like a card with a subtle border"].
Use the existing theme. Do not introduce new colors.
```

**Refactoring:**

```
The file [path] is getting long. Split it into smaller pieces without
changing any behavior. Confirm the app still runs the same way.
```

**Deciding between options:**

```
I want to [goal]. What are the two simplest ways to do this in this codebase?
List them with one-sentence pros and cons. Do not write code yet.
```

---

## Part 4: When things go wrong

**The preview is blank or shows an error.**
Open the Console (in the preview pane), copy the error text, and paste it
directly into the AI chat. If you cannot copy the text for any reason, take
a screenshot and share that instead. Ask the AI to fix that specific error.

**The AI keeps trying the same broken approach.**
Stop it. Tell it: "That approach is not working. Take a step back, look at
the code again, and propose a different approach. Do not write code yet."

**You do not understand what the AI just did.**
Ask: "Explain in plain English what you just changed and why." If the
explanation does not make sense, ask it to undo the change.

**You want to undo a change.**
"Revert the last change." If you committed your work, you can also use Git
to roll back further: "Show me the recent commits, then roll back to [commit]."

**Something is on fire and you panic.**
Stop touching things. Take a screenshot of the error. Ask the AI: "I do not
understand what is happening. Here is the error. Walk me through what is
going wrong, step by step, before changing anything."

**The AI is stuck in a loop and nothing is working.**
Sometimes the AI digs itself into a hole -- it tries fix after fix, each one
breaking something new, and the app is worse than when you started. This
happens. The right move is to cut your losses and start the feature over from
scratch. Tell the AI: "Stop. Revert all the changes you made to this feature
and put the code back the way it was before we started. Do not add anything new."
Once the code is back to a working state, try again with a smaller, clearer
request. If you committed before starting (see Rule 7 above), the AI can just
roll back to that commit: "Roll back to the last commit."

---

## Part 5: What is in this template

You do not need to understand all of this to use the template. It is here so
you can point the AI at it.

- **Next.js** is the web framework. Pages live in `app/`.
- **shadcn/ui** components live in `components/ui/`. These are the building
  blocks (buttons, inputs, dialogs, etc.).
- **Tailwind CSS** handles styling. No separate CSS files needed.
- **TypeScript** is on. The AI will catch type errors before you do.
- **Replit DB** is the database (when you need one). It is built into Replit
  and requires no setup. See Part 6 below.
- **pnpm** is the package manager. The AI will not switch it.

The full rules the AI follows are in `AGENTS.md`. You generally do not need
to read it, but if the AI is doing something weird, that file is the source
of truth.

---

## Part 6: The database (Replit DB)

This template uses **Replit DB**, a database built into Replit. There is
nothing to install, no account to create, no password to manage. It just
works.

You only need to think about the database when your app needs to remember
things between visits. Examples:

- "Save the user's todo list."
- "Remember which posts have been liked."
- "Store form submissions so I can see them later."

Until you ask for something like that, you can ignore this section.

**How to use it (you do not need to do this, the AI does):**

The AI will write code that imports the database, saves things with a
*key* (a name you make up, like `todo:abc123`) and a *value* (the data you
want to store).

**What it is good for:**

- Simple lists of things (todos, notes, bookmarks).
- Settings and preferences.
- Counters, leaderboards, like counts.
- Anything you can describe as "look up X by its id."

**Do not worry about performance.**

You are building a prototype, not a production system. Replit DB is fast
enough for anything you will build here. If the AI ever suggests switching
to a different database, push back — it is almost never necessary at this
stage and will slow you down significantly.

**What it is not good for:**

Replit DB is a *key-value store*. That means it can only look things up by
their key. It cannot do things like:

- "Find all posts from last week."
- "Show me users sorted by name."
- "Which products cost less than $50?"

If your app needs that kind of question-asking, tell the AI early. It will
either help you design the data so the questions work, or recommend moving
to a different database. Catching this early is much easier than rebuilding
later.

**Things to know:**

- The database is part of *your* Repl. If someone forks your project, they
  start with an empty database. That is usually what you want.
- There are size limits (each value is capped at a few MB, and the total
  database size has a limit too). Fine for normal apps; not fine for
  storing images or huge files. Store those somewhere else if needed.
- The database survives restarts. Your data is safe between sessions.

That is it. No setup, no signup, no secrets to manage.

---

## Part 7: Handing off to a developer

If your prototype works well enough that you want to turn it into a real
product, do not try to harden it yourself. Send the GitHub link to CNS and
we will take it from there.

The AI can help you find the link: "What is the GitHub URL for this project?"

That is all you need to do. CNS will handle the rest.

---

## Part 8: Using AI in your prototype

You can build features that use AI — a chatbot, a summarizer, a smart form,
anything that needs a language model. The AI will wire this up for you.

**Important rules:**

- **Use CNS's OpenAI account only.** Do not create your own OpenAI account
  or use any other AI provider. Ask CNS for the API key and add it to
  Replit Secrets as `OPENAI_API_KEY`.
- **Be aware of cost.** Every AI call costs money. The AI will use the
  cheapest model that fits the job, but if your feature calls the AI very
  frequently (on every keystroke, for example) costs can add up quickly.
  When in doubt, ask the AI: "How much will this roughly cost per user?"
- **Your key stays private.** The API key never leaves the server. You do
  not need to worry about this — the AI handles it — but do not paste your
  key anywhere in the code if you are editing manually.

---

## Part 9: Deploying your app

Deployment is built into Replit. You do not need to create any external
accounts or sign up for any other services to deploy your app.

When you want to share your prototype with people who can give you feedback
(not real users at scale - just testers, teammates, friends):

1. Click the Deployments icon in the sidebar (rocket).
2. Choose **Autoscale**. It sleeps when nobody is using it, so it costs
   almost nothing for a prototype with a handful of testers.
3. Add any production secrets to the deployment secrets pane (this is
   separate from your dev secrets).
4. Click Deploy. Replit gives you a URL.

Test the deployed version yourself before sharing it. What works in dev
sometimes breaks in production.

For real product launches with real users, do not deploy this prototype.
Hand it to a developer (see Part 7).

---

## A final note

Vibe coding works well when you treat the AI like a fast, capable junior
developer who has never seen your project before. Be specific. Check its
work. Push back when something looks wrong. The more clearly you can
describe what you want, the better the result will be.

Have fun.
