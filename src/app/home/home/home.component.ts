import { Component } from '@angular/core';
import { HomeService } from '../../Sevices/home.service';
import { Router } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { ExamDetailsFascadeService } from '../../store/fascade/exam-details.fascade';
import { Store } from '@ngrx/store';
import { getExamDetails } from '../../store/actions/exam-details.action';
import { selectExamDetailsSuccessData } from '../../store/selectors/exam-details.selector';
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  BannerImages = [
    {
      url: 'assets/images/banner1.jpg',
    },
    {
      url: 'assets/images/banner1.jpg',
    },
    {
      url: 'assets/images/banner1.jpg',
    }
  ];
 
examList:any
  constructor(private homeService: HomeService,private title: Title, private meta: Meta,private router: Router,private examDetailsFascadeService:ExamDetailsFascadeService,private store:Store) {}

  ngOnInit(): void {

    this.title.setTitle(
      "Premier Academy | Home" 
    );
    this.meta.removeTag('name=description');
    this.meta.removeTag('name=keywords');
    this.meta.addTags([
      {
        name: 'description',
        content: 'Prepare for NEET, IIT-JEE, Foundation/Tuition, CUET, BBA, CGPSC, UPSC, Bank, SSC, and more. Achieve your career goals with expert guidance and make your parents proud of your success!',
      },
      {
        name: 'keywords',
        content: 'NEET preparation, IIT-JEE coaching, foundation courses, tuition classes, CUET preparation, BBA coaching, CGPSC preparation, UPSC coaching, bank exams, SSC preparation, career goals, competitive exams, achieve success, expert guidance, make parents proud',
      },
    ]);
    this.getExamList();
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
    const formattedexamName = examName.replace(/\s+/g, '-');
    this.router.navigate([formattedexamName], {
      state: { examID: examID }
    });
  }
}
