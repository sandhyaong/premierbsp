import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { HomeService } from '../../Sevices/home.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
import { LoginModalComponent } from '../../core/components/login-modal/login-modal.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';
import { isPlatformBrowser } from '@angular/common';
@Component({
  selector: 'app-bba',
  templateUrl: './bba.component.html',
  styleUrl: './bba.component.scss',
})
export class BbaComponent {
  id: any;
  ExamDetail: any;
  BannerImages = [
    {
      url: 'assets/images/bannerBBA.png',
    },
    {
      url: 'assets/images/bannerBBA.png',
    },
  ];

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: true,
    autoplay: true,
    autoWidth: false,
    autoplaySpeed: 700,
    navSpeed: 700,
    responsive: {
      0: {
        items: 1,
      },
      450: {
        items: 2,
      },
      740: {
        items: 4,
      },
      940: {
        items: 4,
      },

      1200: {
        items: 4,
      },
    },
    nav: false,
  };

  customOptionsForBlog: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: true,
    autoplay: true,
    autoWidth: false,
    autoplaySpeed: 1200,
    navSpeed: 700,
    responsive: {
      0: {
        items: 1,
      },
      450: {
        items: 2,
      },
      740: {
        items: 4,
      },
      940: {
        items: 4,
      },

      1200: {
        items: 4,
      },
    },
    nav: false,
  };

  customOptionsForVideos: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    dots: true,
    autoplay: false,
    autoWidth: false,
    autoplaySpeed: 2200,
    navSpeed: 700,
    responsive: {
      0: {
        items: 1,
      },
      400: {
        items: 2,
      },
      740: {
        items: 4,
      },
      940: {
        items: 4,
      },

      1200: {
        items: 4,
      },
    },
    nav: false,
  };

  customOptionsAbout: OwlOptions = {
    loop: true,
    autoplay: true,
    items: 1,
    margin: 10,
    nav: true,
    dots: true,
  };
  resultContents: any[] = [];
  fileContents: any[] = [];
  videoContents: any[] = [];
  isExpanded = false; // Flag to track expanded state
  maxWords = 50;
  contactForm: FormGroup;
  isBrowser: boolean;
 
  constructor(
    @Inject(PLATFORM_ID) private platformId: Object,
    private sanitizer: DomSanitizer,
    private route: ActivatedRoute,
    private homeService: HomeService,
    private router: Router,
    private fb: FormBuilder,
    private title: Title,
    private meta: Meta,
    private modalService: NgbModal,
    private toastr: ToastrService
  ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.email]],
      PhoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      message: [''],
    });
    this.router.events.subscribe(() => {
      const state = this.router.getCurrentNavigation()?.extras.state;
      if (state) {
        this.handleStateChange(state);
      }
    });
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit() {
    const state = history.state;
    if (state && state.examID) {
      this.id = state.examID;
      if (this.id) {
        this.getExamDetailsByID(this.id); // Call method to fetch details using ID
      }
    }
  }
  handleStateChange(state: any): void {
    if (state.examID !== this.id) {
      this.id = state.examID;
      // Add logic to handle new state
      if (this.id) {
        this.getExamDetailsByID(this.id); // Call method to fetch details using ID
      }
    }
  }

  getExamDetailsByID(id: any) {
    this.homeService.getExamById(id).subscribe(
      (response: any) => {
        this.ExamDetail = response.data;
        this.title.setTitle(
          'Premier Academy | ' + this.ExamDetail.examMetaTitle
        );
        this.meta.removeTag('name=description');
        this.meta.removeTag('name=keywords');
        this.meta.addTags([
          {
            name: 'description',
            content: this.ExamDetail.examMetaDescription,
          },
          {
            name: 'keywords',
            content: this.ExamDetail.examMetaKeyword,
          },
        ]);
        this.resultContents = this.ExamDetail.examContents.filter(
          (content: any) => content.examContentType === 'Result'
        );

        this.fileContents = this.ExamDetail.examContents.filter(
          (content: any) => content.examContentType === 'File'
        );

        this.videoContents = this.ExamDetail.examContents
          .filter((content: any) => content.examContentType === 'Video')
          .map((content: any) => ({
            ...content,
            examContentLink: this.sanitizedVideoUrl(content?.examContentLink),
          }));

        this.videoContents = [...this.videoContents];

      },
      (error: any) => {
      }
    );
  }

  sanitizedVideoUrl(url: string): SafeResourceUrl {
    const formattedUrl = url?.split('/')?.[url?.split('/')?.length - 1];
    const embedUrl = `https://www.youtube-nocookie.com/embed/${formattedUrl}`;
    return this.sanitizer.bypassSecurityTrustResourceUrl(embedUrl);
  }

  // Function to strip HTML tags and count the words
  countWords(text: string): number {
    const textWithoutHtml = text.replace(/<[^>]+>/g, ''); // Remove HTML tags
    const words = textWithoutHtml.split(/\s+/).filter(Boolean); // Split into words and filter empty values
    return words.length;
  }

  trackByFn(index: number, item: any): any {
    return item.id || index; // Use a unique identifier, fallback to index if unavailable
  }

  getBoxClass(index: number): string {
    const classes = ['blue-box', 'red-box', 'yellow-box', 'green-box'];
    return classes[index % 4]; // This will loop through the classes based on index
  }
  truncateCourseName(name: string | null, length: number): string {
    if (!name) {
      return '';
    }
    return name.length > length ? name.substring(0, length) + '...' : name;
  }
  navigateToBlogdetails(blogID: number, blogTitle: string) {
    const formattedBlogTitle = blogTitle.replace(/\s+/g, '-');
    this.router.navigate(
      ['blog', this.ExamDetail.examName, formattedBlogTitle],
      {
        state: { blogID: blogID },
      }
    );
  }

  scrollTo(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  navigateToCourseDetails(courseID: number, courseName: string) {
    const formattedCourseTitle = courseName.replace(/\s+/g, '-');
    this.router.navigate([this.ExamDetail.examName, formattedCourseTitle], {
      state: { courseID: courseID },
    });
  }

  RequestACallBack() {
    if (this.contactForm.valid) {
      this.homeService.contactUsPost(this.contactForm.value).subscribe(
        (res: any) => {
          this.contactForm.reset();
          this.toastr.success('Contact saved Successful');
        },
        (error: any) => {
          this.toastr.error('something went wrong');
        }
      );
    } else {
    }
  }

  navigateToLink(link: string, examId: number) {
    const examContentLink = link;
    const token = localStorage.getItem('token');
    const data = {
      userId: localStorage.getItem('id'),
      documentId: examId,
    };
    if (token) {
      this.homeService.fileManagement(data).subscribe({
        next: (res: any) => {
          if (examContentLink) {
if(this.isBrowser){
            window.open(examContentLink, '_blank'); // Open the link in a new tab
}
          } else {
            this.toastr.error('No download link found');
          }
        },
        error: (err: any) => {
          this.toastr.error('Something went wrong');
        },
      });
    } else {
      const modalRef = this.modalService.open(LoginModalComponent, {
        size: 'md', // Optional: 'sm' | 'lg' | 'xl'
        backdrop: 'static', // Prevents closing by clicking outside
        centered: true, // Optional: Centers the modal
      });

      modalRef.result
        .then((result) => {
        })
        .catch((reason) => {
        });
    }
  }
}
