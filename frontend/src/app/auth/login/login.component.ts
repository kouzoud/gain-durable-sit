import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatInputModule, MatButtonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });
  errorMessage: string | null = null;

  onSubmit(): void {
    this.errorMessage = null;
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched(); // Mark all fields as touched to show validation errors
      this.errorMessage = 'Please fix the errors in the form.';
      return;
    }
    this.authService.login(this.loginForm.value as { email: string; password: string })
      .subscribe({
        next: () => this.router.navigate(['/home']),
        error: (err) => {
          this.errorMessage = err.message;
        }
      });
  }

  // onSubmit(): void {
  //   this.errorMessage = null;
  //   if (this.loginForm.valid) {
  //     this.authService.getCsrfCookie().subscribe({
  //       next: () => {
  //         this.authService.login(this.loginForm.value as { email: string; password: string })
  //           .subscribe({
  //             next: () => this.router.navigate(['/home']),
  //             error: (err) => {
  //               this.errorMessage = err.message;
  //             }
  //           });
  //       },
  //       error: (err) => {
  //         this.errorMessage = 'Failed to initialize login. Please try again.';
  //       }
  //     });
  //   }
  // }

}