import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { LoginRequest, LoginResponse } from '../../models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  readonly token = signal<string | null>(null);

  login(request: LoginRequest) {

    return this.http.post<LoginResponse>(
      'http://localhost:8080/auth/login',
      request
    );

  }

  saveToken(token: string) {

    this.token.set(token);

    localStorage.setItem('token', token);

  }

  logout() {

    this.token.set(null);

    localStorage.removeItem('token');

  }

}