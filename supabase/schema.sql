create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  question text not null unique,
  options jsonb not null,
  correct_answer text not null,
  hint text,
  explanation text,
  created_at timestamptz not null default now(),
  constraint quiz_questions_options_array check (jsonb_typeof(options) = 'array')
);

alter table public.quiz_questions enable row level security;

drop policy if exists "Anyone can view quiz questions" on public.quiz_questions;
create policy "Anyone can view quiz questions"
  on public.quiz_questions for select
  using (true);

insert into public.quiz_questions (question, options, correct_answer, hint, explanation)
values
  (
    'What does the Redux store share across this quiz app?',
    '["Only Tailwind CSS classes", "Current question, score, answers, and progress", "Only Supabase environment variables", "Only static page metadata"]'::jsonb,
    'Current question, score, answers, and progress',
    'The store is the shared state container.',
    'React-Redux lets any connected component read quiz state and dispatch quiz actions.'
  ),
  (
    'Which action records a selected multiple-choice answer?',
    '["setQuizData", "resetQuiz", "answerQuestion", "nextQuestion"]'::jsonb,
    'answerQuestion',
    'It is the action tied to the user option click.',
    'answerQuestion stores the selected answer and increments the score when it is correct.'
  ),
  (
    'Why include Supabase in this project?',
    '["To persist quiz questions and future quiz attempts", "To replace Redux reducers", "To compile Tailwind CSS", "To run the browser timer"]'::jsonb,
    'To persist quiz questions and future quiz attempts',
    'Think database and backend.',
    'The app loads questions from Supabase when credentials are configured and falls back locally while developing.'
  )
on conflict (question) do nothing;

create index if not exists quiz_questions_created_at_idx on public.quiz_questions(created_at);
