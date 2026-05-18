import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  hint?: string;
  explanation?: string;
};

export type AnswerRecord = {
  questionId: string;
  selectedAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
};

type QuizState = {
  questions: QuizQuestion[];
  currentQuestionIndex: number;
  score: number;
  answers: AnswerRecord[];
  selectedAnswer: string | null;
  status: "idle" | "active" | "completed";
  timeLeft: number;
  timePerQuestion: number;
};

const initialState: QuizState = {
  questions: [],
  currentQuestionIndex: 0,
  score: 0,
  answers: [],
  selectedAnswer: null,
  status: "idle",
  timeLeft: 30,
  timePerQuestion: 30
};

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    setQuizData: (state, action: PayloadAction<QuizQuestion[]>) => {
      state.questions = action.payload;
      state.currentQuestionIndex = 0;
      state.score = 0;
      state.answers = [];
      state.selectedAnswer = null;
      state.status = action.payload.length ? "active" : "idle";
      state.timeLeft = state.timePerQuestion;
    },
    answerQuestion: (state, action: PayloadAction<string>) => {
      const question = state.questions[state.currentQuestionIndex];

      if (!question || state.selectedAnswer) return;

      const selectedAnswer = action.payload;
      const isCorrect = selectedAnswer === question.correctAnswer;

      state.selectedAnswer = selectedAnswer;
      state.answers.push({
        questionId: question.id,
        selectedAnswer,
        correctAnswer: question.correctAnswer,
        isCorrect
      });

      if (isCorrect) state.score += 1;
    },
    nextQuestion: (state) => {
      if (state.currentQuestionIndex >= state.questions.length - 1) {
        state.status = "completed";
        return;
      }

      state.currentQuestionIndex += 1;
      state.selectedAnswer = null;
      state.timeLeft = state.timePerQuestion;
    },
    resetQuiz: (state) => {
      state.currentQuestionIndex = 0;
      state.score = 0;
      state.answers = [];
      state.selectedAnswer = null;
      state.status = state.questions.length ? "active" : "idle";
      state.timeLeft = state.timePerQuestion;
    },
    tickTimer: (state) => {
      if (state.status !== "active" || state.selectedAnswer || state.timeLeft <= 0) return;
      state.timeLeft -= 1;
    },
    revealTimedOutAnswer: (state) => {
      const question = state.questions[state.currentQuestionIndex];

      if (!question || state.selectedAnswer) return;

      state.selectedAnswer = "No answer";
      state.answers.push({
        questionId: question.id,
        selectedAnswer: "No answer",
        correctAnswer: question.correctAnswer,
        isCorrect: false
      });
    }
  }
});

export const {
  answerQuestion,
  nextQuestion,
  resetQuiz,
  revealTimedOutAnswer,
  setQuizData,
  tickTimer
} = quizSlice.actions;

export default quizSlice.reducer;
