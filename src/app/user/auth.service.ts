import { Injectable } from '@angular/core';
import { User } from 'user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // Using a Signal to store the logged-in user state
  private currentUser = signal<User | null>(null);

  login(user: User): boolean {
    // Basic validation logic
    if (user.uname === 'admin' && user.password === 'password123') {
      this.currentUser.set({ uname: user.uname }); // Store the user info
      return true;
    }
    return false;
  }

  // Getter to allow components to read the current user
  getCurrentUser() {
    return this.currentUser();
  }

  logout() {
    this.currentUser.set(null);
  }
}
