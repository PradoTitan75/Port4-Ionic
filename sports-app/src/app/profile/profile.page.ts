import { Component } from '@angular/core';
import { DbService } from '../services/db.service';
import { ViewDidEnter } from '@ionic/angular';

@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
})
export class ProfilePage implements ViewDidEnter {
  user: any = null;
  totalActivities = 0;
  totalDuration = 0;
  totalCalories = 0;

  constructor(private db: DbService) {}

  async ionViewDidEnter() {
    this.user = await this.db.getCurrentUser();
    if (this.user) {
      const acts = await this.db.getActivities();
      this.totalActivities = acts.length;
      this.totalDuration = acts.reduce((acc: number, curr: any) => acc + (curr.duration || 0), 0);
      this.totalCalories = acts.reduce((acc: number, curr: any) => acc + (curr.calories || 0), 0);
    }
  }
}

