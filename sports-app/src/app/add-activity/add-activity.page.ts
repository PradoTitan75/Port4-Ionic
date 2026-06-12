import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DbService } from '../services/db.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-add-activity',
  standalone: false,
  templateUrl: './add-activity.page.html',
  styleUrls: ['./add-activity.page.scss'],
})
export class AddActivityPage implements OnInit {
  type = '';
  duration: number | null = null;
  calories: number | null = null;
  date: string = new Date().toISOString();

  constructor(
    private router: Router,
    private db: DbService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  async saveActivity() {
    if (!this.type || !this.duration || !this.calories || !this.date) {
      this.showToast('Please fill all fields');
      return;
    }
    const success = await this.db.addActivity({
      type: this.type,
      duration: this.duration,
      calories: this.calories,
      date: this.date
    });

    if (success) {
      this.showToast('Activity added!');
      this.router.navigate(['/dashboard']);
    } else {
      this.showToast('Failed to add activity. Are you logged in?');
    }
  }

  async showToast(msg: string) {
    const t = await this.toastCtrl.create({ message: msg, duration: 2000, position: 'top' });
    t.present();
  }
}

