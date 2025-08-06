import { createAction, props } from "@ngrx/store";

export const getExamDetails = createAction(
    "[Exam Details] Get Exam Details"
)

export const getExamDetailsSuccess = createAction(
    "[Exam Details] Get Exam Details Succeeded",
    props<{data:any}>()
)

export const getExamDetailsFail = createAction(
    "[Exam Details] Get Exam Details Failed",
    props<{error:any}>()
)