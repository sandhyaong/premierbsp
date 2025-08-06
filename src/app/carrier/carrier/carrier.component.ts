import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HomeService } from '../../Sevices/home.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-carrier',
  templateUrl: './carrier.component.html',
  styleUrl: './carrier.component.scss'
})
export class CarrierComponent {
  contactForm: FormGroup;
  careerOptions: any[] = [
    { career: 'Faculty' },
    { career: 'Back Office' },
    { career: 'Reception' },
    { career: 'Telecalling' },
    { career: 'Marketing' },
    { career: 'Other' }
  ];
  selectedFile: File | null = null;
  constructor(private fb: FormBuilder, private homeService: HomeService,private toastr: ToastrService ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.email]],
      phoneNumber: [
        '',
        [Validators.required, Validators.pattern('^[0-9]{10}$')],
      ],
      position: ['', Validators.required],
      message: [''],
      file: ['',Validators.required],
    });
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      console.log(this.contactForm.value);
      const formData = new FormData();

      // Append form fields
      formData.append('Name', this.contactForm.get('name')?.value);
      formData.append('Email', this.contactForm.get('email')?.value);
      formData.append('PhoneNumber', this.contactForm.get('phoneNumber')?.value);
      formData.append('Position', this.contactForm.get('position')?.value);
      formData.append('Message', this.contactForm.get('message')?.value);

      // Append the file if it exists
      const fileControl = this.contactForm.get('file');
      if (fileControl && fileControl.value) {
        formData.append('ResumeFile', this.selectedFile, this.selectedFile.name);
      }

      this.homeService.careerPost(formData).subscribe((res)=>{
        this.toastr.success('Your request has been sent successfully');
        this.contactForm.reset();
      })    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input && input.files) {
      this.selectedFile = input.files[0]; // Track the selected file
    }
  
  }
}
