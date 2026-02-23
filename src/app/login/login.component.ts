import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../user/user.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `
  <div class="auth-container">
      <h2>Login</h2>
      <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
        
        <div class="form-group">
          <label for="uname">Username</label>
          <input id="uname" type="text" formControlName="uname",class="form-input" />
          <div *ngIf="loginForm.get('uname')?.invalid && loginForm.get('uname')?.touched" class="error-text">
            Username is required.
          </div>
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input id="password" type="password" formControlName="password" ,class="form-input" />
          <div *ngIf="loginForm.get('password')?.invalid && loginForm.get('password')?.touched" class="error-text">
            Password is required.
          </div>
        </div>

        <div *ngIf="errorMessage" class="error global-error">
          {{ errorMessage }}
        </div>

        <button type="submit", class='btn-primary'>Submit</button>
      </form>
    </div>
  `,
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = '';

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    this.loginForm = this.fb.group({
      uname: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  onSubmit() {
    // If form is empty/invalid, show validation messages
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    // Pass data to the service
    const isValid = this.authService.login(this.loginForm.value);

    if (isValid) {
      this.errorMessage = '';
      this.router.navigate(['/home']);
    } else {
      this.errorMessage =
        'Invalid username or password. Try admin / password123';
    }
  }
}
