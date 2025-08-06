import { Component } from '@angular/core';
import { HomeService } from '../../Sevices/home.service';

@Component({
  selector: 'app-blog-details',
  templateUrl: './blog-details.component.html',
  styleUrl: './blog-details.component.scss'
})
export class BlogDetailsComponent {
  blogID:any
  blogDetails:any
  constructor(private homeService: HomeService){

  }
  ngOnInit() {
    const state = history.state;
    if (state && state.blogID) {
      this.blogID=state.blogID;
      if (this.blogID) {
            this.getBlogDetailsByID(this.blogID); // Call method to fetch details using ID
          }
    } 
  }
  getBlogDetailsByID(id: any){
    this.homeService.getBlogById(id).subscribe(
      (response:any) => {
        this.blogDetails = response.data;
      })
    }
}
