import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InnerpagesRoutingModule } from './innerpages-routing.module';
import { HomeService } from '../Sevices/home.service';
import { CarouselModule } from 'ngx-owl-carousel-o';

@NgModule({
  declarations: [
  ],
  imports: [
    CommonModule,
    InnerpagesRoutingModule,
    CarouselModule
  ]
})
export class InnerpagesModule { }
