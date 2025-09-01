import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <nav class="nav">
      <a routerLink="/">Dashboard</a>
      <a routerLink="/accounts">Accounts</a>
      <a routerLink="/auth/login">Login</a>
    </nav>
    <main class="container">
      <router-outlet></router-outlet>
    </main>
  `
})
export class AppComponent {}
