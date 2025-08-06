import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

import { initializeApp } from 'firebase/app';
import { getDatabase, ref, onValue, runTransaction } from 'firebase/database';
import { environment } from '../environments/environment';
import { isPlatformBrowser } from '@angular/common';
import { AngularFireDatabase, AngularFireObject } from '@angular/fire/compat/database';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'premierAcademy';
  visitorCount: number = 0;
  isBrowser: boolean;
  visitorCountRef: AngularFireObject<number>;
  visitorCount$: Observable<number | null>;
  constructor( private router: Router,@Inject(PLATFORM_ID) private platformId: Object,private db: AngularFireDatabase){
    this.isBrowser = isPlatformBrowser(this.platformId);
    this.visitorCountRef = this.db.object<number>('visitorCount'); // Reference
    this.visitorCount$ = this.visitorCountRef.valueChanges();
  }
 
  

  ngOnInit() {
    const app = initializeApp(environment.firebaseConfig);

    // Get Realtime Database reference
    const database = getDatabase(app);

    this.visitorCount$.subscribe((count) => {
      this.visitorCount = count || 0;
    });

    // Increment visitor count
    this.incrementVisitorCount();


if( this.isBrowser){
    this.router?.events?.subscribe((event:any) => {
      if (event instanceof NavigationEnd) {
        window.scrollTo(0, 0);
      }
    });
  }
}

  incrementVisitorCount() {
    if (this.isBrowser) {
      const visitorCountRef = this.db.database.ref('visitorCount');
      console.log(visitorCountRef, 'anv');
      
      // Get current value of visitor count, and then increment it
      visitorCountRef.get().then((snapshot) => {
        const currentCount = snapshot.val() || 0;
        visitorCountRef.set(currentCount + 1);
      }).catch((error) => {
        console.error('Error getting current count: ', error);
      });
    } else {
      console.log('Skipping increment, as this is not running in the browser.');
    }
  }
  
  
  
}
