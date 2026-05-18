"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Lightbulb, Loader2, RotateCcw, Timer, Trophy, XCircle } from "lucide-react";
import { answerQuestion, nextQuestion, resetQuiz, revealTimedOutAnswer, setQuizData, tickTimer } from "@/store/quizSlice";
import type { AnswerRecord, QuizQuestion } from "@/store/quizSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { getQuizQuestions } from "@/lib/quiz-service";

export function QuizApp() {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(true);
  const [showHint, setShowHint] = useState(false);
  const { answers, currentQuestionIndex, questions, score, selectedAnswer, status, timeLeft, timePerQuestion } =
    useAppSelector((state) => state.quiz);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const questionNumber = Math.min(currentQuestionIndex + 1, totalQuestions || 1);
  const isComplete = status === "completed";
  const progress = totalQuestions ? Math.round((answers.length / totalQuestions) * 100) : 0;
  const timerProgress = Math.max(0, Math.round((timeLeft / timePerQuestion) * 100));

  const resultLabel = useMemo(() => {
    if (!totalQuestions) return "No questions loaded";
    const percentage = Math.round((score / totalQuestions) * 100);
    if (percentage >= 80) return "Excellent work";
    if (percentage >= 50) return "Solid progress";
    return "Good warm-up";
  }, [score, totalQuestions]);

  useEffect(() => {
    let mounted = true;

    getQuizQuestions()
      .then((questionsData) => {
        if (mounted) dispatch(setQuizData(questionsData));
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [dispatch]);

  useEffect(() => {
    setShowHint(false);
  }, [currentQuestionIndex]);

  useEffect(() => {
    if (status !== "active" || selectedAnswer || loading) return;

    if (timeLeft === 0) {
      dispatch(revealTimedOutAnswer());
      return;
    }

    const timer = window.setTimeout(() => dispatch(tickTimer()), 1000);
    return () => window.clearTimeout(timer);
  }, [dispatch, loading, selectedAnswer, status, timeLeft]);

  const handleRestart = () => {
    setShowHint(false);
    dispatch(resetQuiz());
  };

  const handleNext = () => {
    setShowHint(false);
    dispatch(nextQuestion());
  };

  if (loading) {
    return (
      <main className="grid min-h-screen place-items-center px-5">
        <div className="flex items-center gap-3 rounded-md border border-black/10 bg-white px-5 py-4 font-bold shadow-soft">
          <Loader2 className="animate-spin" size={22} />
          Loading quiz
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-5 py-8 md:py-12">
      <section className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1fr_360px]">
        <div className="rounded-lg border border-black/10 bg-white p-5 shadow-soft md:p-8">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-black uppercase text-rust">Interactive quiz</p>
              <h1 className="mt-2 text-3xl font-black text-ink md:text-5xl">ReactJS QuizApp</h1>
            </div>
            <button
              type="button"
              onClick={handleRestart}
              className="focus-ring inline-flex h-11 items-center gap-2 rounded-md border border-black/10 bg-paper px-4 font-bold hover:bg-black/5"
            >
              <RotateCcw size={18} />
              Restart
            </button>
          </div>

          <div className="mb-8">
            <div className="mb-2 flex items-center justify-between gap-3 text-sm font-bold">
              <span>
                Question {questionNumber} of {totalQuestions}
              </span>
              <span>{progress}% complete</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-black/10">
              <div className="h-full rounded-full bg-fern transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {isComplete ? (
            <ResultsSummary answers={answers} questions={questions} resultLabel={resultLabel} score={score} onRestart={handleRestart} />
          ) : (
            currentQuestion && (
              <div className="animate-[fadeIn_250ms_ease-out]">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 rounded-md bg-blue/20 px-3 py-2 text-sm font-black text-ink">
                    <Timer size={16} />
                    {timeLeft}s left
                  </div>
                  <div className="h-2 w-40 overflow-hidden rounded-full bg-black/10">
                    <div className="h-full rounded-full bg-gold transition-all duration-500" style={{ width: `${timerProgress}%` }} />
                  </div>
                </div>

                <h2 className="max-w-3xl text-2xl font-[600] leading-snug text-ink md:text-3xl">{currentQuestion.question}</h2>

                <div className="mt-7 grid gap-3">
                  {currentQuestion.options.map((option) => {
                    const isSelected = selectedAnswer === option;
                    const isCorrect = currentQuestion.correctAnswer === option;
                    const showResult = Boolean(selectedAnswer);
                    const optionClass = showResult
                      ? isCorrect
                        ? "border-fern bg-fern/10 text-fern"
                        : isSelected
                          ? "border-rust bg-rust/10 text-rust"
                          : "border-black/10 bg-white"
                      : "border-black/10 bg-white hover:border-blue hover:bg-blue/10";

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={Boolean(selectedAnswer)}
                        onClick={() => dispatch(answerQuestion(option))}
                        className={`focus-ring flex min-h-14 items-center justify-between gap-4 rounded-md border px-4 py-3 text-left font-bold transition ${optionClass}`}
                      >
                        <span>{option}</span>
                        {showResult && isCorrect && <CheckCircle2 size={20} />}
                        {showResult && isSelected && !isCorrect && <XCircle size={20} />}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setShowHint((value) => !value)}
                    className="focus-ring inline-flex h-11 items-center gap-2 rounded-md border border-black/10 bg-paper px-4 font-bold hover:bg-black/5"
                  >
                    <Lightbulb size={18} />
                    Hint
                  </button>
                  <button
                    type="button"
                    disabled={!selectedAnswer}
                    onClick={handleNext}
                    className="focus-ring h-11 rounded-md bg-ink px-5 font-bold text-paper hover:bg-black"
                  >
                    {currentQuestionIndex === totalQuestions - 1 ? "Show results" : "Next question"}
                  </button>
                </div>

                {showHint && currentQuestion.hint && (
                  <p className="mt-4 rounded-md border border-gold/60 bg-gold/20 p-4 font-semibold text-ink">{currentQuestion.hint}</p>
                )}

                {selectedAnswer && currentQuestion.explanation && (
                  <p className="mt-4 rounded-md border border-black/10 bg-paper p-4 leading-7 text-black/75">
                    {currentQuestion.explanation}
                  </p>
                )}
              </div>
            )
          )}
        </div>

        <aside className="rounded-lg border border-black/10 bg-ink p-5 text-paper shadow-soft">
          <div className="flex items-center gap-3">
            <div className="grid size-12 place-items-center rounded-md bg-gold text-ink">
              <Trophy size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-paper/70">Score</p>
              <p className="text-3xl font-black">
                {score}/{totalQuestions}
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-5 gap-2">
            {questions.map((question, index) => {
              const answer = answers.find((item) => item.questionId === question.id);
              const markerClass = answer
                ? answer.isCorrect
                  ? "bg-fern text-white"
                  : "bg-rust text-white"
                : index === currentQuestionIndex
                  ? "bg-gold text-ink"
                  : "bg-white/10 text-paper";

              return (
                <div key={question.id} className={`grid aspect-square place-items-center rounded-md text-sm font-black ${markerClass}`}>
                  {index + 1}
                </div>
              );
            })}
          </div>
        </aside>
      </section>
    </main>
  );
}

type ResultsSummaryProps = {
  answers: AnswerRecord[];
  questions: QuizQuestion[];
  resultLabel: string;
  score: number;
  onRestart: () => void;
};

function ResultsSummary({ answers, questions, resultLabel, score, onRestart }: ResultsSummaryProps) {
  const percentage = questions.length ? Math.round((score / questions.length) * 100) : 0;

  return (
    <div className="animate-[fadeIn_250ms_ease-out]">
      <div className="rounded-lg bg-paper p-6">
        <p className="text-sm font-black uppercase text-fern">{resultLabel}</p>
        <h2 className="mt-2 text-4xl font-black text-ink">{percentage}%</h2>
        <p className="mt-2 text-black/70">
          You scored {score} out of {questions.length}. Review the summary below, then restart when you want another run.
        </p>
      </div>

      <div className="mt-6 space-y-3">
        {questions.map((question, index) => {
          const answer = answers.find((item) => item.questionId === question.id);

          return (
            <div key={question.id} className="rounded-md border border-black/10 bg-white p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-black text-black/50">Question {index + 1}</p>
                  <h3 className="mt-1 font-black text-ink">{question.question}</h3>
                </div>
                {answer?.isCorrect ? <CheckCircle2 className="shrink-0 text-fern" /> : <XCircle className="shrink-0 text-rust" />}
              </div>
              <p className="mt-3 text-sm text-black/70">Your answer: {answer?.selectedAnswer ?? "No answer"}</p>
              <p className="mt-1 text-sm font-bold text-ink">Correct answer: {question.correctAnswer}</p>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="focus-ring mt-6 inline-flex h-12 items-center gap-2 rounded-md bg-ink px-5 font-bold text-paper hover:bg-black"
      >
        <RotateCcw size={18} />
        Restart quiz
      </button>
    </div>
  );
}
