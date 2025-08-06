import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable } from 'rxjs';
import { HomeService } from '../../../Sevices/home.service';
import { ToastrService } from 'ngx-toastr';
import { initializeApp } from 'firebase/app';
import {
  getAuth,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  PhoneAuthProvider,
  ConfirmationResult,
  signInWithCredential,
} from 'firebase/auth';
import { environment } from '../../../../environments/environment';
import { SharedServiceService } from '../../../Sevices/shared-service.service';
import { LoaderServiceService } from '../../../Sevices/loader-service.service';
import { ExamDetailsFascadeService } from '../../../store/fascade/exam-details.fascade';
import { getExamDetails } from '../../../store/actions/exam-details.action';
import { selectExamDetailsSuccessData } from '../../../store/selectors/exam-details.selector';
import { Store } from '@ngrx/store';
@Component({
  selector: 'app-login-modal',
  templateUrl: './login-modal.component.html',
  styleUrls: ['./login-modal.component.scss']
})
export class LoginModalComponent {
  // To control the visibility of the name input field
  @ViewChild('inputElement', { static: false }) inputRef!: ElementRef; 
  isNameRequired = false;
  app = initializeApp(environment.firebaseConfig);
  auth = getAuth(this.app);
  phoneNumber: string = '';
  verificationCode: string = '';
  verificationId: string = '';
  recaptchaVerifier: RecaptchaVerifier | undefined;
  showOTPfield:boolean=false;
  otp:string=''
  examList:any
  selectedExams: number[] = [];
  constructor(public activeModal: NgbActiveModal,
    private homeService: HomeService,
    private toastr: ToastrService,
    private SharedService: SharedServiceService,
  private loaderService:LoaderServiceService,
private examDetailsFascadeService:ExamDetailsFascadeService,
private store:Store) {

  }
  ngAfterViewChecked() {
    // Check if the ng-select is visible and the @ViewChild reference is set
    if (this.isNameRequired && this.inputRef) {
      this.togglePlaceholder();
    }
  }
  ngAfterViewInit() {
    if (!this.recaptchaVerifier) {
      this.recaptchaVerifier = new RecaptchaVerifier(this.auth,
        'recaptcha-container', // ID of the element to render reCAPTCHA
        { size: 'invisible' }, // Provide options as an object
      );
    }
  }
  ngOnInit() {
    this.getExamList();
    // Listen for mobile input changes
    // this.form.controls['phoneNumber'].valueChanges.subscribe(() => {
    //   this.onMobileChange();
    // });
    this.recaptchaVerifier = new RecaptchaVerifier(this.auth, 'recaptcha-container', {
      size: 'invisible', // Set it to 'invisible' or 'normal' for visible reCAPTCHA
    });
  }


  close(): void {
    this.loaderService.hide();
    this.activeModal.close('Close click');
  }

  save(): void {
    this.activeModal.close('Save click');
  }

  dismissModal(reason: any): void {
    this.activeModal.dismiss(reason);
  }

  form = new FormGroup({
    phoneNumber: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[0-9]{10}$/)
    ]),
    name: new FormControl('', []), // Initially not required
    email: new FormControl('', [Validators.email]),
  });

  authentication() {
      const formValue = {
        ...this.form.value, // Existing form values
        examIds: this.selectedExams, // Add examIds key
      };
  
    this.homeService.Authentication(formValue).subscribe(
      (res: any) => {
        if (res?.data?.token) {
          localStorage.setItem('token', res.data.token);
          localStorage.setItem('id', res.data.user.id);
          localStorage.setItem('name', res.data.user.userName);
          this.SharedService.setUserName(res.data.user.userName);
          this.toastr.success('Authentication successful');
          this.activeModal.close('Close click');
        } else {
          this.toastr.error('Authentication failed');
        }
      },
      (error) => {
        this.toastr.error('An error occurred during authentication');
      }
    );
  }
  
 
  checkMobileExistence(phoneNumber: string): Observable<boolean> {
    return new Observable<boolean>((observer) => {
      this.homeService.isMobileNumberExists(phoneNumber).subscribe({
     
        next: (res: any) => {
          if (res.data) {
            observer.next(true); // Mobile exists
            this.sendVerificationCode(phoneNumber);
            this.isNameRequired=false
          } else {

            observer.next(false); // Mobile does not exist
            this.isNameRequired=false
          }
          observer.complete(); // Complete the observable
        },
        error: (err) => {
          observer.error(err); // Handle errors
        }
      });
    });
  }


  onSubmit() {
    if (this.form.valid) {
      this.sendVerificationCode(this.form.value.phoneNumber)
    } else {
    }
  }

  onMobileChange() {
    const mobileValue = this.form.controls['phoneNumber'].value;
    
    // if (mobileValue && mobileValue.length === 10) {

      this.homeService.isMobileNumberExists(mobileValue).subscribe({
     
        next: (res: any) => {
          if (res.data) {
            this.sendVerificationCode(mobileValue);
            this.isNameRequired=false
          } else {

            this.isNameRequired=true
          }
        },
        error: (err) => {
        }
      });
     
    // }
  }
  sendVerificationCode(phoneNumber:any) {
    const appVerifier = this.recaptchaVerifier;

    signInWithPhoneNumber(this.auth, '+91'+phoneNumber, appVerifier)
      .then((confirmationResult: ConfirmationResult) => {
        this.verificationId = confirmationResult.verificationId;
        this.toastr.success('OTP sent Successfully');
        this.showOTPfield=true
        this.loaderService.show();
      })
      .catch((error: any) => {
        this.toastr.error(error.message || 'Error during signInWithPhoneNumber');
      });
  }

  verifyCode() {
    const credential = PhoneAuthProvider.credential(
      this.verificationId,
      this.verificationCode
    );
this.loaderService.hide();
    signInWithCredential(this.auth, credential) // Import signInWithCredential
      .then((userCredential:any) => {
        this.toastr.success('OTP Verified Successfully');
        this.authentication();
      })
      .catch((error: any) => {
        this.toastr.error(error.message || 'Error during Verification');
      });
    }

   getExamList(): void {
        this.examDetailsFascadeService.dispatch(getExamDetails());
        this.store.select(selectExamDetailsSuccessData as any).subscribe((results:any)=>{
          this.examList = results.map((exam:any) => ({
            id: exam.examID,
            name: exam.examName
          }));
                })
              }
            
              togglePlaceholder() {
                if (!this.inputRef) {
                  return;
                }
            
                const ngSelectContainer = this.inputRef.nativeElement.querySelector('.ng-select-container');

  // Access the placeholder within the container
  const placeholder = ngSelectContainer?.querySelector('.ng-placeholder');
                if (!placeholder) {
                  return;
                }
            console.log(this.selectedExams.length)
                if (this.selectedExams.length === 0) {
                  placeholder.style.display = 'block'; // Show placeholder
                  placeholder.style.color = '#646161';
                  placeholder.style.padding = '5px 32px';
                } else {
                  placeholder.style.display = 'none'; // Hide placeholder
                }
              }
            
              onChange() {
               
                // Whenever the selection changes, check if the placeholder should be visible
                this.togglePlaceholder();
              }
}
