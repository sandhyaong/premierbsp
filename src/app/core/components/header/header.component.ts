import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { LoginModalComponent } from '../login-modal/login-modal.component';
import { SharedServiceService } from '../../../Sevices/shared-service.service';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  isHomeRoute: boolean = false;
  extractedWord: string = '';
  username!: string | null;
  isBrowser: boolean;
  constructor(private route: ActivatedRoute,private router: Router,private modalService: NgbModal,private SharedService: SharedServiceService,@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }
  
  ngOnInit(): void {
    if(this.isBrowser){
      this.SharedService.userName$.subscribe((name) => {
        if (name) {
          this.username = name;
        } else {
            this.username = localStorage.getItem('name');
          
          
        }
      });
  
      // Ensure username is set from localStorage on component load
      if (!this.username) {
          this.username = localStorage.getItem('name');
        
        
      }
    }
   

    // Subscribe to the URL segments
    this.route.url.subscribe((segments) => {
      // Extract the second segment (between the first and second "/")
      if (segments.length > 1) {
        this.extractedWord = segments[1].path; // Extract the second segment
      }
    });
}

navigateToHome() {
  this.router.navigate(['']); // Redirects to the home route
}

openModal(): void {
  if(this.username && this.username.length > 0){

  }
    else{
      const modalRef = this.modalService.open(LoginModalComponent, {
        size: 'md', // Optional: 'sm' | 'lg' | 'xl'
        backdrop: 'static', // Prevents closing by clicking outside
        centered: true // Optional: Centers the modal
      });
    
      modalRef.result
        .then((result) => {
        })
        .catch((reason) => {
        });
    }
  }
  


logout(){
  localStorage.clear();
  this.SharedService.clearUserName();
}
}
