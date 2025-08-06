import { createSelector } from "@ngrx/store";
import { AppState } from "../../app.state";
import { ExamDetailsState } from "../reducers/exam-details.reducer";

export const selectExamDetailsSelector = (state: AppState): ExamDetailsState =>
    state.examDetailsState;
export const selectExamDetailsSuccessData = createSelector(
    selectExamDetailsSelector,
    (state: ExamDetailsState) => {
       return state.examList.data}
  );

  export const selectExamDetailsFailedResponse = createSelector(
    selectExamDetailsSelector,
    (state: ExamDetailsState) => state.examList.error
  );