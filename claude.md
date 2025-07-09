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