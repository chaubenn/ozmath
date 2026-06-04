# AI grading

See the [README](./README.md#ai-grading-optional) for setup. Add `VITE_OPENAI_API_KEY` to `.env` and restart `npm run dev`.

Without a key, written submissions use keyword-based fallback grading in `src/services/openai.ts`.
