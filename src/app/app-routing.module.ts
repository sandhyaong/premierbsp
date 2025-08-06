import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BbaComponent } from './innerpages/bba/bba.component';
import { AboutCourseComponent } from './innerpages/about-course/about-course.component';

const routes: Routes = [
  // { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: '', loadChildren: () => import('./home/home.module').then(m => m.HomeModule) },
  // { path: 'cources', loadChildren: () => import('./innerpages/innerpages.module').then(m => m.InnerpagesModule)},
  { path: 'contact-us', loadChildren: () => import('./contact-us/contact-us.module').then(m => m.ContactUsModule)},
  { path: 'career', loadChildren: () => import('./carrier/carrier.module').then(m => m.CarrierModule)},
  { path: 'privacy-policy', loadChildren: () => import('./privacy-policy/privacy-policy.module').then(m => m.PrivacyPolicyModule)},
  { path: 'terms-and-conditions', loadChildren: () => import('./terms-and-conditions/terms-and-conditions.module').then(m => m.TermsAndConditionsModule)},
  { path: 'blog', loadChildren: () => import('./blog/blog.module').then(m => m.BlogModule)},
  {
    path: ':name', 
    component: BbaComponent
  },
  {
    path: ':name/:course', 
    component: AboutCourseComponent 
  }
]
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
