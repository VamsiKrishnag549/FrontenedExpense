import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  standalone: true,
  selector: 'app-signup',
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {

  email = '';
  password = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

  signup() {
    if (!this.email || !this.password) {
      alert('Email and password are required');
      return;
    }

    this.auth.signup(this.email, this.password).subscribe({
      next: (res: string) => {
        alert(res); // "User registered successfully"
        this.router.navigate(['/login']);
      },
      error: (err: HttpErrorResponse) => {
        if (err.error && typeof err.error === 'string') {
          alert(err.error);
        } else {
          alert('Signup failed. Backend not reachable.');
        }
      }
    });
  }
}

