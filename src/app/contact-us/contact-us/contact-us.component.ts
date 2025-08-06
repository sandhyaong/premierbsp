import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HomeService } from '../../Sevices/home.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.scss'
})
export class ContactUsComponent {
  contactForm: FormGroup;

  constructor(private fb: FormBuilder, private homeService: HomeService,private toastr: ToastrService ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      message: ['']
    });
  }

  onSubmit() {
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
