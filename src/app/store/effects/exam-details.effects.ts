import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { concatLatestFrom } from "@ngrx/operators";
import { catchError, filter, map, mergeMap } from "rxjs/operators";
import { of } from "rxjs";


import { Store } from "@ngrx/store";
import { HomeService } from "../../Sevices/home.service";
import { getExamDetails, getExamDetailsFail, getExamDetailsSuccess } from "../actions/exam-details.action";
import { selectExamDetailsSuccessData } from "../selectors/exam-details.selector";


@Injectable()
export class SalesExamDetailsEffect {
  constructor(
    private action$: Actions,
    private homeService: HomeService,
    private store: Store
  ) {}

  getExamList$ = createEffect(() =>
    this.action$.pipe(
      ofType(getExamDetails), // Listen for the getExamDetails action
      concatLatestFrom(() => this.store.select(selectExamDetailsSuccessData as any)), // Fetch the latest store data
      filter(([_, exam]) => {
        return !(Array.isArray(exam as any) && (exam as any).length > 0); // Check if exam is not an array or is empty
      }),
      mergeMap(() =>
        this.homeService.getExamList().pipe(
          map(({ data }) =>
            getExamDetailsSuccess({ data }) // Dispatch success action with data
          ),
          catchError((error) =>
            of(getExamDetailsFail({ error })) // Dispatch fail action with error
          )
        )
      )
    )
  );
  
  
  
}