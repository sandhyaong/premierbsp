import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { catchError, map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HomeService {

  baseUrl: string = environment.baseurl
  getExamLists:string='Exam/GetActiveExam'
  getExamDetailById:string='Exam/'
  getBlogDetailById:string='Blog/'
  getCourseByID:string='Course/'
  IsMobileNumberExist:string='User/MobileNumberExist'
  authtentication:string='User/Authentication'
  FileManagement:string='FileManagement/AddOrUpdateUserDownload'
  contactUs:string='Contact/SaveContact'
  careerpost:string='Career'
  constructor(private http: HttpClient) {}
  handleError(error: any): any {
    throw new Error('Method not implemented.');
  }

  getExamList(): Observable<any> {
    return this.http.get(`${this.baseUrl}/${this.getExamLists}`);
    
  }
  getExamById(id:any): Observable<any> {
    return this.http.get(`${this.baseUrl}/${this.getExamDetailById}${id}`);
    
  }

  getBlogById(id:any): Observable<any> {
    return this.http.get(`${this.baseUrl}/${this.getBlogDetailById}${id}`);
    
  }

  getcourseById(id:any): Observable<any> {
    return this.http.get(`${this.baseUrl}/${this.getCourseByID}${id}`);
    
  }
  isMobileNumberExists(mobileNumber: any): Observable<any> {
    const params = new HttpParams().set('mobilenumber', mobileNumber);

    return this.http.post(`${this.baseUrl}/${this.IsMobileNumberExist}`, null, { params });
  }

  Authentication(userData:any){
    return this.http.post(`${this.baseUrl}/${this.authtentication}`, userData);
  }
  fileManagement(filedata:any){
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.post(`${this.baseUrl}/${this.FileManagement}`, filedata,{ headers });
  }
  contactUsPost(userData:any){
    return this.http.post(`${this.baseUrl}/${this.contactUs}`, userData);
  }
  careerPost(userData:any){
    return this.http.post(`${this.baseUrl}/${this.careerpost}`, userData);
  }
}
