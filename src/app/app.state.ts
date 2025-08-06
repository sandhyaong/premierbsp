import { ActionReducerMap } from "@ngrx/store";
import { examDetailsReducer, ExamDetailsState } from "./store/reducers/exam-details.reducer";
export interface AppState{
    examDetailsState:ExamDetailsState
}

export const reducers:ActionReducerMap<AppState> = {
    examDetailsState:examDetailsReducer
}