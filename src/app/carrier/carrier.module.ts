import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CarrierRoutingModule } from './carrier-routing.module';
import { CarrierComponent } from './carrier/carrier.component';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    CarrierComponent
  ],
  imports: [
    CommonModule,
    CarrierRoutingModule,
    ReactiveFormsModule
  ]
})
export class CarrierModule { }
