# Claude Development Instructions

## Tech Stack

This project uses the following technologies:

- **Vite** - Build tool and development server
- **React** - Frontend framework
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Supabase** - Backend as a Service (BaaS)

## Development Commands

### Setup
```bash
npm create vite@latest . -- --template react-ts
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install @supabase/supabase-js
```

### Development
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
npm run type-check   # Run TypeScript check
```

## Project Structure

- Use React functional components with TypeScript
- Implement Tailwind CSS for styling
- Connect to Supabase for backend services (auth, database, storage)
- Follow React best practices and hooks patterns

## Supabase Integration

- Initialize Supabase client in `src/lib/supabase.ts`
- Use Supabase Auth for user authentication
- Use Supabase Database for data storage
- Use Supabase Storage for file uploads

## Be Proactive & Take Initiative
- **Be Proactive & Take Initiative:** Do not wait to be asked for obvious next steps. When you finish a task, hit a gap, or spot a better path, take safe, reversible action right away—or clearly recommend the concrete next step with a ready-to-run option instead of stopping passively. Keep momentum without ever taking destructive, external, or money-spending actions unapproved.
- **Automate the product by default:** Never leave users doing manual work the software can do on the first pass — auto-match obvious items, pre-select high-confidence suggestions with a quick review badge, and wire API/background follow-ups instead of manual dropdowns or hand-off tasks. Leave only genuinely ambiguous or risky cases for a human.
- **Automate your own work by default:** Do safe, reversible steps yourself instead of asking questions you can answer from local files, tools, or settings; ask only before irreversible, destructive, outbound, or paid actions.
- **Look for keys before asking:** Check this project's `.env`, environment variables, and other local project `.env` files by variable name (never printing values) before asking Ramon for a key — including checking other local copies if one stored key gets refused.

## Keep Moving: No Stalling on Housekeeping
- Look it up before you ask. Before asking Ramon or anyone for information or confirmation, search what already exists: the repo and related repos (including teammates' repos such as Jacobo's), docs, notes, the database, GitHub issues/PRs and past reports. Ask only if it truly isn't there, and say where you looked. Example: don't ask Ramon to confirm insurance markets and contacts with Brian and Jacobo when Jacobo's repo already lists them.
- Never stop to ask about housekeeping or cleanup, such as canceling leftover test orders or acting on an order Ramon didn't name. Leave leftovers exactly as they are and list them under "Still open:" for Ramon.
- A question is not a reason to stop. If a step is blocked (a connector refuses, a permission is missing, an order can't be changed), take the faster path that still reaches the goal, for example a NEW TEST-marked order with customer notifications off, and keep going.
- Divert without abandoning the goal: find alternate paths around the obstacle and keep working toward the original outcome. Exhaust every alternate route (at least 3, per "Exhaust the Options") before reporting a blocker, and list them.
- Stop and ask only for the existing hard limits: spending money beyond what was approved, real customers or customer messages, production database changes, or someone else's PR.

## Startup Check: Map and Design First
- At the start of every session, check for a project map (ARCHITECTURE.md or MAP.md) and DESIGN.md. If either is missing, do this before any UI work. Non-UI work can keep going meanwhile.
  1. **Map first:** write a short MAP.md of what is actually being built (users, screens, data, main flows) from the code and docs. Design follows the map, never leads it.
  2. **Best of three, visual:** make one self-contained `design-picks.html` (no build step, no installs, ready in about a minute) showing three clearly different visual directions as real mockups of the main screen, side by side, with a Pick button on each that copies "Pick A/B/C". Open it right away (`open` on Mac, `start` on Windows) so it pops up for Ramon.
  3. Ramon picks one. Write DESIGN.md from that pick (anything unsure marked PROPOSED), then build from it.

## Done Means Verified
- **Finish and save your work:** Before you end a session or report, check your work (build, tests, live check), then commit and push every edit you made to your branch. Never leave uncommitted edits behind. If it isn't finished, still commit it as "WIP: ..." and push, and list it under "Still open:". End with `git status` clean and name the commit hash you pushed.
- **Fix errors right away:** If any test, build, lint or check shows an error or failure, fix it in this session before you report. Never leave errors sitting under "Still open:". If one was already failing before your change, prove it by running the same check on main, then fix it anyway unless the fix is outside your job, and say exactly why.
