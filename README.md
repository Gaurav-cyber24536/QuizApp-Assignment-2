# Quiz Redux App

A standalone Next.js quiz app built with React, Redux Toolkit, React-Redux, Tailwind CSS, and Supabase-ready question storage.

## Run

```bash
npm install
npm run dev
```

## Supabase

The app works with local fallback questions by default. To load questions from Supabase:

1. Run `supabase/schema.sql` in your Supabase SQL editor.
2. Copy `.env.local.example` to `.env.local`.
3. Add your Supabase URL and anon key.

The Redux slice exposes the requested actions: `answerQuestion`, `nextQuestion`, `resetQuiz`, and `setQuizData`.
