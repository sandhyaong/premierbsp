import { Component, Input } from '@angular/core';
import { HomeService } from '../../../Sevices/home.service';
import { Router } from '@angular/router';
import { ExamDetailsFascadeService } from '../../../store/fascade/exam-details.fascade';
import { getExamDetails } from '../../../store/actions/exam-details.action';
import { Store } from '@ngrx/store';
import { selectExamDetailsSuccessData } from '../../../store/selectors/exam-details.selector';
``

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  
  examList: any[] = [];
  @Input() visitorCount: number;
    constructor(private homeService: HomeService,private router: Router,private examDetailsFascadeService:ExamDetailsFascadeService,private store:Store) {}
  
    ngOnInit(): void {
      this.getExamList();
      console.log(this.visitorCount);
    }
  
    getExamList(): void {
      this.examDetailsFascadeService.dispatch(getExamDetails());
      this.store.select(selectExamDetailsSuccessData as any).subscribe((results:any)=>{
                  this.examList = results;
              })
      // this.homeService.getExamList().subscribe(
      //   (response) => {
      //     this.examList = response.data;
      //   },
      //   (error) => {
      //     console.error('Error fetching data:', error);
      //   }
      // );
    }
    navigateToCourse(examID:number,examName:string):void {
      this.router.navigate([examName], {
        state: { examID: examID }
      });
    }
    getGroupedExams(): any[][] {
      const chunkSize = 5; // Number of items per group
      const groupedExams: any[][] = [];
      for (let i = 0; i < this.examList?.length; i += chunkSize) {
        groupedExams.push(this.examList?.slice(i, i + chunkSize));
      }
      return groupedExams;
    }


    navigateTo(path: string): void {
      this.router.navigate([path]);
    }
}
