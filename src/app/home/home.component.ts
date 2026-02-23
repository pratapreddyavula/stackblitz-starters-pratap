import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../user/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
   <div class="home-container">
      <h1>Welcome, {{ username }}!</h1>
      <p>You have successfully logged into your dashboard.</p>
      
      <div class="user-card">
        <p><strong>Logged in as:</strong> {{ username }}</p>
      </div>

      <button (click)="onLogout()" class="btn-logout">Logout</button>
    </div>
  `,
})
export class HomeComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  // Retrieve the username from the service
  // If no user is found (e.g., direct URL access), default to 'Guest'
  username = this.authService.getCurrentUser()?.uname || 'Guest';

  onLogout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
