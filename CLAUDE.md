# LTI - Talent Tracking System

## Project Overview

Full-stack recruitment/ATS (Applicant Tracking System) application. React frontend + Express/TypeScript backend with PostgreSQL via Prisma ORM. The frontend focus is on building features for recruiters to manage candidates, positions, and interview workflows.

## Architecture

```
├── frontend/          # React 18 (Create React App) - port 3000
│   └── src/
│       ├── components/   # Page-level and reusable components
│       ├── services/     # API client functions (axios/fetch)
│       └── assets/       # Static images
├── backend/           # Express + TypeScript - port 3010
│   └── src/
│       ├── domain/models/       # DDD entities
│       ├── application/services/ # Business logic
│       ├── presentation/controllers/
│       └── routes/
├── docker-compose.yml  # PostgreSQL container
└── backend/prisma/     # Schema + migrations
```

## Tech Stack

### Frontend (primary development area)
- **Framework:** React 18.3 with Create React App (not ejected)
- **Language:** TypeScript preferred for new code (mixed .ts/.js codebase)
- **Routing:** react-router-dom v6 (BrowserRouter, Routes, Route)
- **UI Library:** React Bootstrap 2.10 + Bootstrap 5.3
- **Icons:** react-bootstrap-icons
- **Date Handling:** react-datepicker
- **HTTP Client:** axios (in services/) and fetch (in components) - prefer axios via service layer
- **State:** React useState hooks (no global state library)

### Backend (reference only - avoid modifying unless necessary)
- **Runtime:** Node.js with Express 4.19
- **ORM:** Prisma 5.13 with PostgreSQL
- **Docs:** Swagger/OpenAPI at `/api-docs`

## Commands

```bash
# Frontend
cd frontend && npm install        # Install dependencies
cd frontend && npm start          # Dev server on port 3000
cd frontend && npm run build      # Production build
cd frontend && npm test           # Run tests (jest)

# Backend
cd backend && npm install         # Install dependencies
cd backend && npm run dev         # Dev server with hot reload on port 3010
cd backend && npm run build       # Compile TypeScript
cd backend && npm start           # Run compiled JS

# Database
docker-compose up -d              # Start PostgreSQL container
cd backend && npx prisma generate # Generate Prisma client
cd backend && npx prisma migrate dev # Run migrations
cd backend && ts-node seed.ts     # Seed sample data
```

## Frontend Development Rules (always apply when implementing)

### File Conventions
- New components: use TypeScript (`.tsx`) with `React.FC` typing
- New services: use TypeScript (`.ts`) with proper return type annotations
- Component files: PascalCase (e.g., `CandidateList.tsx`)
- Service files: camelCase (e.g., `positionService.ts`)
- One component per file, default export

### TypeScript Strictness
- No `any` types — define proper types/interfaces for props, API responses, and state
- Strict mode enabled — respect it

### Component Patterns
- Functional components with hooks only (no class components)
- Single responsibility: if a component exceeds ~150 lines or handles more than one concept, split it
- Extract reusable logic into custom hooks (`src/hooks/`)
- Use React Bootstrap components for layout and UI (`Container`, `Row`, `Col`, `Card`, `Form`, `Button`, etc.)
- Use `react-router-dom` `Link` and `useNavigate` for navigation
- KISS: don't over-build. Fewer animations, fewer wrappers, less global state. A simple, fast, accessible component wins

### Accessibility (WCAG 2.2 AA — mandatory)
- Semantic HTML before ARIA. ARIA only when no native element exists
- Minimum contrast ratio 4.5:1 for normal text
- Full keyboard navigation with visible focus indicators
- Labels on all form fields, alt text on images, landmarks (`<nav>`, `<main>`, `<aside>`)
- Respect `prefers-reduced-motion` for animations

### Performance
- Lazy load heavy components with `React.lazy` + `Suspense`
- Images: use `loading="lazy"` (except LCP image → `fetchpriority="high"`)
- Don't optimize without measuring — use Lighthouse/PageSpeed first

### Security
- Never use `dangerouslySetInnerHTML` without sanitizing (DOMPurify)
- Never expose API keys or secrets in client code
- Validate inputs on client (UX) AND server (security) — always both
- Run `npm audit` when adding new dependencies

### API Integration
- Backend runs on `http://localhost:3010`
- Create service functions in `src/services/` for API calls
- Use axios for HTTP requests
- API spec available at `backend/api-spec.yaml`

### Available API Endpoints
- `POST /candidates` - Create candidate (with educations, workExperiences, cv)
- `GET /position/:id/candidates` - Get candidates for a position
- `PUT /candidates/:id` - Update candidate interview stage
- `POST /upload` - Upload CV file (PDF/DOCX only)

### Styling
- Bootstrap 5 utility classes for spacing, layout, flexbox
- React Bootstrap components for consistent UI
- Mobile first: start with small layout, expand upward
- Custom CSS in component-specific `.css` files when needed
- No CSS-in-JS or Tailwind
- Visual feedback: hover/focus states, loading skeletons for async data

### Testing
- Testing library: Jest + @testing-library/react
- No jest.config.js at frontend level (uses CRA defaults)
- Test files: co-locate with components as `ComponentName.test.tsx`

## Domain Model (key entities)

- **Candidate** - firstName, lastName, email, phone, address, educations[], workExperiences[], resumes[]
- **Position** - title, description, status (Draft/Open/Filled/Closed), location, company, interviewFlow
- **Application** - links Candidate to Position, tracks currentInterviewStep
- **Interview** - interviewDate, score, result, notes (linked to Application + InterviewStep + Employee)
- **InterviewFlow** - ordered InterviewSteps defining the hiring pipeline
- **Company** - name, employees[], positions[]

## Skills

### `/frontend-feature <description>`
Implements a frontend feature end-to-end following all project practices. Shows a plan, asks for confirmation, then builds with TypeScript, a11y, testing, and proper structure baked in.

Example: `/frontend-feature Create a list of boxes that show the current candidates position`

### `/frontend-practices`
Deep audit of existing code against modern frontend best practices. Use for:

- **Reviewing existing code**: `/frontend-practices src/components/MyComponent.tsx`
- **After a Lighthouse report**: paste the report + invoke for prioritized fixes
- **Pre-commit sanity check**: run on changed files for a detailed violation report

## Important Notes

- The real entry point is `src/App.js` (not `App.tsx` which is CRA boilerplate)
- UI text is in Spanish (this is intentional)
- The `Positions.tsx` component uses mock data - API integration pending
- The `candidateService.js` uses hardcoded `localhost:3010` URLs
- No global state management - use prop drilling or consider adding Context if state sharing becomes complex
- No authentication/authorization implemented yet
