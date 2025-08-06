import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import {MatIcon, MatIconModule} from '@angular/material/icon';
import { LoaderComponent } from './components/loader/loader.component';
import { LoginModalComponent } from './components/login-modal/login-modal.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';

@NgModule({
  declarations: [
    HeaderComponent,
    FooterComponent,
    LoaderComponent,
    LoginModalComponent,
  ],
  exports:[HeaderComponent,FooterComponent,LoaderComponent],
  imports: [
    CommonModule,
    MatIcon,
    NgbModule,
    ReactiveFormsModule,
    FormsModule,
    NgSelectModule
  ]
})
export class CoreModule { }
