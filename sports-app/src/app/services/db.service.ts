import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class DbService {
  private _storage: Storage | null = null;

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    const storage = await this.storage.create();
    this._storage = storage;
  }

  public async set(key: string, value: any) {
    await this._storage?.set(key, value);
  }

  public async get(key: string) {
    return await this._storage?.get(key);
  }

  // Auth Methods
  public async registerUser(user: any) {
    const users = await this.get('users') || [];
    users.push(user);
    await this.set('users', users);
    return true;
  }

  public async loginUser(email: string, pass: string) {
    const users = await this.get('users') || [];
    const user = users.find((u: any) => u.email === email && u.password === pass);
    if (user) {
      await this.set('currentUser', user);
      return user;
    }
    return null;
  }

  public async logoutUser() {
    await this.set('currentUser', null);
  }

  public async getCurrentUser() {
    return await this.get('currentUser');
  }

  // Activity Methods
  public async addActivity(activity: any) {
    const user = await this.getCurrentUser();
    if (!user) return false;
    
    const allActivities = await this.get('activities') || [];
    activity.userId = user.email; // simple foreign key
    activity.id = new Date().getTime();
    allActivities.push(activity);
    await this.set('activities', allActivities);
    return true;
  }

  public async getActivities() {
    const user = await this.getCurrentUser();
    if (!user) return [];
    const allActivities = await this.get('activities') || [];
    return allActivities.filter((a: any) => a.userId === user.email);
  }

  // Profile
  public async resetPassword(email: string, newPass: string) {
    const users = await this.get('users') || [];
    const idx = users.findIndex((u: any) => u.email === email);
    if (idx !== -1) {
      users[idx].password = newPass;
      await this.set('users', users);
      return true;
    }
    return false;
  }
}
