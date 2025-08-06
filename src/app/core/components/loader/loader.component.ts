import { Component } from '@angular/core';
import { LoaderServiceService } from '../../../Sevices/loader-service.service';

@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrl: './loader.component.scss'
})
export class LoaderComponent {
  isLoading = true;

  constructor(private loaderService: LoaderServiceService) { }

  ngOnInit(): void {
    this.loaderService.isLoading.subscribe((value:boolean) => {
      this.isLoading = value;
    });
  }
}
