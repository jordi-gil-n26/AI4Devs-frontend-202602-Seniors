# Frontend Practices Audit — Current State

> Generated: 2026-05-07 | Tool: `/frontend-practices`

---

## Violations Found

### Structure

| # | File | Lines | Severity | Issue |
|---|------|-------|----------|-------|
| S1 | `AddCandidateForm.js` | all | **warning** | 279-line component handling form state, education/experience sections, CV upload, date formatting, and API submission. Exceeds ~150 lines and handles 4+ concepts |
| S2 | `FileUploader.js` | all | **warning** | Contains API call logic (`fetch` to `/upload`) that belongs in `src/services/`. Components should not call APIs directly |
| S3 | `AddCandidateForm.js` | all | **warning** | No `.tsx` — the most complex component in the codebase lacks TypeScript |
| S4 | `RecruiterDashboard.js`, `AddCandidateForm.js`, `FileUploader.js` | all | **warning** | All three are `.js`, not `.tsx`. Only `Positions.tsx` follows the convention |
| S5 | all | — | **info** | Missing `src/hooks/`, `src/types/` directories. No custom hooks exist |

### Code Quality

| # | File | Lines | Severity | Issue |
|---|------|-------|----------|-------|
| Q1 | `AddCandidateForm.js` | 2 | **info** | `InputGroup` imported but never used (also flagged by ESLint at build time) |
| Q2 | `FileUploader.js` | 7 | **info** | `fileData` state is set but only used to show a static success message — the value itself is never rendered |
| Q3 | `candidateService.js` | 8,21 | **warning** | Hardcoded `http://localhost:3010` — should come from an env variable (`REACT_APP_API_URL`) |
| Q4 | `FileUploader.js` | 23 | **warning** | Same hardcoded URL, but in a component instead of a service |
| Q5 | `AddCandidateForm.js` | 76 | **warning** | Uses raw `fetch` instead of the axios service layer — inconsistency across the codebase |

### Performance

| # | File | Lines | Severity | Issue |
|---|------|-------|----------|-------|
| P1 | `App.js` | all | **info** | No route-level code splitting. All components load eagerly. Use `React.lazy` + `Suspense` per route |
| P2 | `RecruiterDashboard.js` | 7 | **info** | Logo `<img>` has no `loading` attribute. For non-LCP images use `loading="lazy"`; for the LCP hero image use `fetchpriority="high"` |

### Security

| # | File | Lines | Severity | Issue |
|---|------|-------|----------|-------|
| SC1 | `candidateService.js`, `FileUploader.js`, `AddCandidateForm.js` | 8,23,76 | **warning** | Hardcoded `localhost` URLs will be shipped to production as-is. Use `process.env.REACT_APP_API_URL` |
| SC2 | `AddCandidateForm.js` | all | **warning** | No client-side validation beyond HTML `required`. Inputs like email, phone, and dates are sent to the API without format checks. Add Zod or at minimum regex validation before submit |
| SC3 | `FileUploader.js` | 10–13 | **warning** | No file type validation on the client before upload. The server accepts only PDF/DOCX but the client has no guard — user gets a silent failure or generic error |

### UX / Accessibility

| # | File | Lines | Severity | Issue |
|---|------|-------|----------|-------|
| A1 | `FileUploader.js` | 35–37 | **critical** | Upload errors are only `console.error`'d — the user gets no feedback when the upload fails |
| A2 | `FileUploader.js` | 46–51 | **warning** | `aria-describedby="basic-addon2"` references an ID that doesn't exist in the DOM |
| A3 | `FileUploader.js` | 60 | **info** | "Selected file:" text is in English while the rest of the UI is Spanish |
| A4 | `RecruiterDashboard.js` | all | **warning** | No `<main>` landmark. The page root is a `<Container>` div with no semantic role |
| A5 | `AddCandidateForm.js` | all | **warning** | No `<main>` landmark wrapping the form page |
| A6 | `Positions.tsx` | all | **warning** | No `<main>` landmark. Filter controls have no `<fieldset>`/`<legend>` grouping |
| A7 | `AddCandidateForm.js` | 169–216 | **warning** | Education/experience `FormControl` inputs use `placeholder` as their only label — no `<Form.Label>` or `aria-label`. Placeholders disappear on input and fail WCAG 2.2 |
| A8 | `Positions.tsx` | 29,35 | **info** | `Form.Control as="select"` is a deprecated Bootstrap pattern; use `Form.Select` |
| A9 | `index.tsx` | 18 | **info** | `reportWebVitals()` called with no handler — metrics are measured but never reported anywhere |

### KISS

| # | File | Severity | Issue |
|---|------|----------|-------|
| K1 | `AddCandidateForm.js` | **info** | Dynamic education/experience sections add complexity without meaningful UX benefit at this stage |

### i18n

| # | Severity | Issue |
|---|----------|-------|
| I1 | **info** | UI strings are hardcoded in Spanish throughout. No i18n layer. Acceptable for now, but a future language switch would require touching every component |

---

## Positive Patterns

- `Positions.tsx` uses TypeScript with a proper `type Position` definition and `React.FC` — the right model for new components
- `RecruiterDashboard.js` is clean, short, and single-responsibility
- `FileUploader.js` correctly uses a `loading` state with a spinner for async feedback
- `React.StrictMode` is enabled in `index.tsx`
- `candidateService.js` correctly separates API logic from the component (partially)

---

## Priority Actions

1. **Fix silent upload error (A1) — critical UX regression**
   `FileUploader.js:35` — add an `error` state and render an `<Alert variant="danger">` when upload fails. Users currently have no idea their CV wasn't uploaded.

2. **Add env variable for API base URL (SC1/Q3/Q4)**
   Create `frontend/.env` with `REACT_APP_API_URL=http://localhost:3010`, replace all 3 hardcoded URLs, and document it in `.env.example`. Without this, the app is broken in any non-local environment.

3. **Add labels to all form inputs (A7)**
   Education and work experience `FormControl` elements use only `placeholder` text. Add `aria-label` props at minimum — this is a WCAG 2.2 failure and affects all screen reader users.
