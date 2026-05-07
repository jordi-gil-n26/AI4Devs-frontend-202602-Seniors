Implement the following frontend feature: $ARGUMENTS

## Implementation Process

1. **Understand**: Identify what components, services, hooks, and types are needed
2. **Plan**: Show a brief plan (files to create/modify) and ask for confirmation before proceeding
3. **Implement**: Build the feature following all rules below
4. **Verify**: Run the dev server and tests to confirm it works

## Rules (apply all of these while building)

### Structure
- TypeScript (`.tsx` / `.ts`) — no `any` types, strict interfaces for props and data
- Single responsibility: one concept per component, max ~150 lines. Split if larger
- Custom hooks in `src/hooks/` for reusable or testable logic
- Service functions in `src/services/` for API calls (axios)
- One component per file, default export, PascalCase filename

### UI & Styling
- Use React Bootstrap components (`Container`, `Row`, `Col`, `Card`, `Form`, `Button`, etc.)
- Bootstrap 5 utility classes for spacing and layout
- Mobile first: design for small screens, expand upward
- Visual feedback: loading skeletons/spinners for async data, hover/focus states
- KISS: build the simplest UI that solves the problem. Don't over-design

### Accessibility (WCAG 2.2 AA)
- Semantic HTML first (`<nav>`, `<main>`, `<section>`, `<ul>`, `<button>`, etc.)
- ARIA only when no native element exists
- All form fields must have labels
- All images must have alt text
- Full keyboard navigation with visible focus
- Minimum contrast 4.5:1
- Respect `prefers-reduced-motion`

### Performance
- Lazy load heavy components (`React.lazy` + `Suspense`)
- Images: `loading="lazy"` (except hero/LCP image)
- Don't add unnecessary dependencies

### Security
- Never use `dangerouslySetInnerHTML` without DOMPurify
- Never expose secrets in client code
- Validate user inputs before sending to API

### API Integration
- Backend at `http://localhost:3010`
- Check `backend/api-spec.yaml` for available endpoints and schemas
- Create typed service functions in `src/services/`
- Handle loading, error, and empty states in the UI

### Testing
- Write tests with Jest + @testing-library/react
- Co-locate as `ComponentName.test.tsx`
- Test user interactions and key rendering logic

### Navigation
- Add route in `src/App.js` if it's a new page
- Use `react-router-dom` `Link` / `useNavigate` for navigation
- UI text in Spanish (matching existing app)
