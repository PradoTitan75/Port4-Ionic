import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DbService } from '../services/db.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  email = '';
  password = '';

  constructor(
    private router: Router,
    private db: DbService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {}

  async login() {
    if (!this.email || !this.password) {
      this.showToast('Please enter email and password');
      return;
    }
    const user = await this.db.loginUser(this.email, this.password);
    if (user) {
      this.router.navigate(['/dashboard']);
    } else {
      this.showToast('Invalid credentials');
    }
  }

  async showToast(msg: string) {
    const t = await this.toastCtrl.create({ message: msg, duration: 2000, position: 'top' });
    t.present();
  }
}

