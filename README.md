# OzMath

Vue 3 practice app for Queensland senior mathematics: **Mathematical Methods** and **Specialist Mathematics** problem banks, practice exams, progress on the dashboard, and optional AI grading. All progress is stored in the browser (`localStorage`); no backend database or payments.

## Features

- **Problem banks** — QCE-style and extra problems for Methods and Specialist (multiple choice and written).
- **Math input** — TipTap editor with MathQuill/KaTeX.
- **AI grading** (optional) — OpenAI-based marking of written answers, with keyword fallback when no API key is set.
- **Practice exams** — Filtered timed tests, summary, and review flows.
- **Dashboard** — Accuracy, recent mistakes, and history from local storage.

## Architecture

```text
┌──────────────────────────────────────────────────────────┐
│  Browser (Vite + Vue 3 + Vuetify + Pinia + Vue Router)   │
│  • Static problem data (src/data/*.ts)                   │
│  • Attempts & tests → localStorage                       │
│  • Optional OpenAI client for written grading            │
└──────────────────────────────────────────────────────────┘
```

| Area | Location |
|------|----------|
| Problem content | `src/data/problems.ts`, `methodsPremium.ts`, `specialistProblems.ts`, `specialistPremium.ts` |
| Problem UI | `src/views/methods/*`, `src/views/specialist/*` |
| Practice tests | `src/stores/testStore.ts`, `src/views/PracticeTestSetup.vue`, `Test*View.vue` |
| Dashboard | `src/views/StarterPage.vue` |
| AI grading | `src/services/openai.ts` |

Deploy as a static SPA (e.g. Netlify: `npm run build`, publish `dist`).

## Prerequisites

- Node.js 20+
- npm 9+
- OpenAI API key (optional, for AI grading)

## Local development

```bash
npm install
cp env-example.txt .env
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). The app redirects `/` → `/starter`.

### AI grading (optional)

1. Create a key at [OpenAI API keys](https://platform.openai.com/api-keys).
2. Add to `.env`:

   ```env
   VITE_OPENAI_API_KEY=sk-proj-...
   ```

3. Restart the dev server.
4. Open a **written** problem and submit an answer.

Without the key, submissions use basic keyword matching in `src/services/openai.ts`.

**Note:** The key is included in the client bundle (`dangerouslyAllowBrowser`). Fine for personal/local use; use a server-side proxy before exposing a public deployment.

### Scripts

```bash
npm run build      # Production build → dist/
npm run preview    # Preview production build
npm run typecheck  # vue-tsc
npm run lint       # ESLint
```

## Data & storage

| Key | Purpose |
|-----|---------|
| `ozmath_problem_attempts` | Per-problem submissions |
| `ozmath_test_results` | Completed practice exams |
| `ozmath_test_state` | In-progress test session |
| `sidebar_opened_groups` | Sidebar expand state |

Clear site data in the browser to reset progress.

## Publishing

If this repo ever contained secrets in git history, rotate keys before going public. See [docs/PUBLISHING.md](./docs/PUBLISHING.md).
