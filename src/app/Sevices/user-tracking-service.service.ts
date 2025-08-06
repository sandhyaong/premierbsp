import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserTrackingServiceService {
  private apiUrl = 'https://your-dotnet-api-url.com/api/user-tracking'; // Replace with your actual API endpoint

  constructor(private http: HttpClient) {}

  trackUser(data: any) {
    // return this.http.post(this.apiUrl, data).subscribe({
    //   next: () => console.log('User tracked successfully'),
    //   error: (err) => console.error('Error tracking user:', err),
    // });
  }
}
