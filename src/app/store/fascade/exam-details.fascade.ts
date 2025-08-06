import { Injectable } from "@angular/core";
import { Action, Store } from "@ngrx/store";
import { selectExamDetailsSuccessData } from "../selectors/exam-details.selector";

@Injectable({
    providedIn: "root",
  })
  export class ExamDetailsFascadeService {
    constructor(private store: Store) {}
    dispatch(action: Action): void {
      this.store.dispatch(action);
    }

  
}