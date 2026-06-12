import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DbService } from '../services/db.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage implements OnInit {
  name = '';
  email = '';
  password = '';

  constructor(
    private router: Router,
    private db: DbService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  async register() {
    if (!this.name || !this.email || !this.password) {
      this.showToast('Please fill all fields');
      return;
    }
    const success = await this.db.registerUser({
      name: this.name,
      email: this.email,
      password: this.password
    });
    if (success) {
      this.showToast('Registration successful! Please login.');
      this.router.navigate(['/login']);
    }
  }

  async showToast(msg: string) {
    const t = await this.toastCtrl.create({ message: msg, duration: 2000, position: 'top' });
    t.present();
  }
}

