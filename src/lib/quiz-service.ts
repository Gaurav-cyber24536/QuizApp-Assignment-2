import { fallbackQuizQuestions, shuffleQuestions } from "@/lib/quiz-data";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import type { QuizQuestion } from "@/store/quizSlice";

type QuizQuestionRow = {
  id: string;
  question: string;
  options: string[];
  correct_answer: string;
  hint: string | null;
  explanation: string | null;
};

export async function getQuizQuestions(): Promise<QuizQuestion[]> {
  if (!isSupabaseConfigured) return shuffleQuestions(fallbackQuizQuestions);

  const { data, error } = await supabase
    .from("quiz_questions")
    .select("id, question, options, correct_answer, hint, explanation")
    .order("created_at", { ascending: true });

  if (error || !data?.length) return shuffleQuestions(fallbackQuizQuestions);

  return shuffleQuestions(
    (data as QuizQuestionRow[]).map((question) => ({
      id: question.id,
      question: question.question,
      options: question.options,
      correctAnswer: question.correct_answer,
      hint: question.hint ?? undefined,
      explanation: question.explanation ?? undefined
    }))
  );
}
