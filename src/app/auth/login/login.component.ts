import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email: string = '';
  password: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  // 🔐 LOGIN METHOD
  login() {
    this.errorMessage = '';

    if (!this.email || !this.password) {
      this.errorMessage = 'Email and password are required';
      return;
    }

    this.loading = true;

    this.authService.login(this.email, this.password)
      .subscribe({
        next: (token: string) => {
          // ✅ SAVE JWT TOKEN
          this.authService.saveToken(token);

          // ✅ REDIRECT TO DASHBOARD
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = 'Invalid email or password';
          this.loading = false;
        }
      });
  }

  // ➜ NAVIGATE TO SIGNUP
  goToSignup() {
    this.router.navigate(['/signup']);
  }
}
