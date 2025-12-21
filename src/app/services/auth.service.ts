import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly baseUrl = `${environment.apiUrl}/api/auth`;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  // 🔐 SIGNUP
  signup(email: string, password: string) {
    return this.http.post(
      `${this.baseUrl}/signup`,
      { email, password },
      { responseType: 'text' }
    );
  }

  // 🔐 LOGIN → RETURNS JWT TOKEN (TEXT)
  login(email: string, password: string) {
    return this.http.post(
      `${this.baseUrl}/login`,
      { email, password },
      { responseType: 'text' }
    );
  }

  // 💾 SAVE TOKEN
  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  // 🔑 GET TOKEN
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // ✅ LOGIN STATUS
  isLoggedIn(): boolean {
  return !!localStorage.getItem('token');
}


  // 🚪 LOGOUT
  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
