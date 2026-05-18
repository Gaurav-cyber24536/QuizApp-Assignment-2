import { configureStore } from "@reduxjs/toolkit";
import quizReducer from "@/store/quizSlice";

export const makeStore = () =>
  configureStore({
    reducer: {
      quiz: quizReducer
    }
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
