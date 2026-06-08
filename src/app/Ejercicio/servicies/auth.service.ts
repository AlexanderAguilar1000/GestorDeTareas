import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { RegisterRequest } from '../interface/Ejercicio.interface';
import { AUTH_ENDPOINTS, TOKEN_KEY } from '../config/api.config';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  constructor(private httpClient: HttpClient, private router: Router) {}

  login(username: string, password: String): Observable<any> {
    return this.httpClient.post<any>(AUTH_ENDPOINTS.login, { username, password }).pipe(
      tap(response => {
        if (response.token) {
          console.log(response.token);
          this.setToken(response.token);
        }
      })
    );
  }

  private setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  }

  private getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(TOKEN_KEY);
    }
    return null;
  }

  private decodeTokenPayload(token: string): Record<string, any> {
    return JSON.parse(atob(token.split('.')[1]));
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) {
      return false;
    }
    const payload = this.decodeTokenPayload(token);
    const exp = payload['exp'] * 1000;
    return Date.now() < exp;
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.router.navigate(['/login']);
  }

  register(request: RegisterRequest): Observable<any> {
    return this.httpClient.post<any>(AUTH_ENDPOINTS.register, request).pipe(
      tap(response => {
        this.setToken(response.token);
      })
    );
  }

  getUsernameFromToken(): string | null {
    const token = this.getToken();
    if (!token) return null;
    const payload = this.decodeTokenPayload(token);
    return payload['sub'] || null;
  }
}
