import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login-component',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `<h2>Loan Management</h2>

  <form [formGroup]="form" (ngSubmit)="login()">
  
    <div>
      <label>Email</label><br>
      <input
        type="email"
        formControlName="email">
    </div>
  
    <br>
  
    <div>
      <label>Password</label><br>
      <input
        type="password"
        formControlName="password">
    </div>
  
    <br>
  
    <button type="submit">
      Login
    </button>
  
  </form>y`,
  styleUrl: './login-component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  login(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
  
    this.authService.login(this.form.getRawValue())
      .subscribe({
        next: (response) => {
  
          this.authService.saveToken(response.token);
  
          this.router.navigate(['/loans']);
  
        },
        error: (error) => {
  
          console.error('Login error', error);
  
          alert('Invalid credentials');
  
        }
      });
  
  }
}
