import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DbService } from '../services/db.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-forgot-password',
  standalone: false,
  templateUrl: './forgot-password.page.html',
  styleUrls: ['./forgot-password.page.scss'],
})
export class ForgotPasswordPage implements OnInit {
  email = '';
  newPassword = '';

  constructor(
    private router: Router,
    private db: DbService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  async resetPassword() {
    if (!this.email || !this.newPassword) {
      this.showToast('Please fill all fields');
      return;
    }
    const success = await this.db.resetPassword(this.email, this.newPassword);
    if (success) {
      this.showToast('Password reset successfully!');
      this.router.navigate(['/login']);
    } else {
      this.showToast('Email not found.');
    }
  }

  async showToast(msg: string) {
    const t = await this.toastCtrl.create({ message: msg, duration: 2000, position: 'top' });
    t.present();
  }
}

