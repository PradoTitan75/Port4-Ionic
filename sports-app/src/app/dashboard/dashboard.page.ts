import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DbService } from '../services/db.service';
import { ViewDidEnter } from '@ionic/angular';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
})
export class DashboardPage implements ViewDidEnter {
  activities: any[] = [];
  userName = '';

  constructor(
    private router: Router,
    private db: DbService
  ) {}

  async ionViewDidEnter() {
    const user = await this.db.getCurrentUser();
    if (!user) {
      this.router.navigate(['/login']);
      return;
    }
    this.userName = user.name;
    this.activities = await this.db.getActivities();
  }

  logout() {
    this.db.logoutUser();
    this.router.navigate(['/login']);
  }

  addActivity() {
    this.router.navigate(['/add-activity']);
  }
  
  viewProfile() {
    this.router.navigate(['/profile']);
  }
}

