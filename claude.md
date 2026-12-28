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
