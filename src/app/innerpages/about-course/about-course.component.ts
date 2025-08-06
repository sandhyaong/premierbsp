import { Component } from '@angular/core';
import { HomeService } from '../../Sevices/home.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-about-course',
  templateUrl: './about-course.component.html',
  styleUrl: './about-course.component.scss'
})
export class AboutCourseComponent {
  BannerImages=[
    {
      url:'../../../assets/images/banner1.jpg'
    },
    {
      url:'../../../assets/images/banner1.jpg'
    }
  ]
  AboutBBAImg=[
    {
      url:'assets/images/classroomImg1.png'
    },
    {
      url:'assets/images/classroomImg1.png'
    }
  ]

  courseID:any
    courseDetails:any
     contactForm: FormGroup;
    constructor(private homeService: HomeService,private fb: FormBuilder,private toastr: ToastrService){
   this.contactForm = this.fb.group({
        name: ['', Validators.required],
        email: ['', [Validators.email]],
        PhoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
        message: ['']
      });
    }
    
    ngOnInit() {
      const state = history.state;
      if (state && state.courseID) {
        this.courseID=state.courseID;
        if (this.courseID) {
              this.getCourseDetailsByID(this.courseID); // Call method to fetch details using ID
            }
      } 
    }
    getCourseDetailsByID(id: any){
      this.homeService.getcourseById(id).subscribe(
        (response:any) => {
          this.courseDetails = response.data;
        })
      }

      RequestACallBack(){
        if (this.contactForm.valid) {
          this.homeService.contactUsPost(this.contactForm.value).subscribe((res:any)=>{
            this.contactForm.reset();
            this.toastr.success('Contact saved Successful');
          },(error:any)=>{
            this.toastr.error('something went wrong');
          })
        } else {
        }
      }
}
