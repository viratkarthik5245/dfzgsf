import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-login-page',
  template: `
    <div class="card">
      <h2>Login (Demo)</h2>
      <form (ngSubmit)="login()">
        <div><input placeholder="Email" [(ngModel)]="email" name="email"/></div>
        <div><input placeholder="Password" [(ngModel)]="password" name="password" type="password"/></div>
        <button type="submit">Login</button>
      </form>
    </div>
  `
})
export class LoginPage {
  email = 'demo@user.com';
  password = 'password';
  constructor(private http: HttpClient) {}
  login() {
    this.http.post<any>('/api/auth/login', { email: this.email, password: this.password })
      .subscribe(res => {
        localStorage.setItem('jwt', res.token);
        alert('Logged in! Token saved to localStorage.');
      });
  }
}
