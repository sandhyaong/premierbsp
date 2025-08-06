import { Action, createReducer, on } from "@ngrx/store";
import { getExamDetailsFail, getExamDetailsSuccess } from "../actions/exam-details.action";


export interface ExamDetailsState {
 examList:{
    data:any;
    error:any;
 }
}

export const initialState: ExamDetailsState = {
    examList:{
        data:null,
        error:null
     }
};

const _reducer = createReducer(
  initialState,
  on(
    getExamDetailsSuccess,
    (state, action): ExamDetailsState => {
      return {
        ...state,
        examList:{
            data:action.data,
            error: null,
        },
      };
    }
  ),
  on(
    getExamDetailsFail,
    (state, { error }): ExamDetailsState => {
      return {
        ...state,
        examList: {
         data:null,
         error
        },
      };
    }
  ),
  
);

export function examDetailsReducer(
  state: ExamDetailsState | undefined,
  action: Action
): ExamDetailsState {
  return _reducer(state, action);
}
