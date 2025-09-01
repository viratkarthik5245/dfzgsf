import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-dashboard-page',
  template: `
    <div class="card">
      <h2>Overview</h2>
      <p>Total Balance (demo): ₹ 12,500.00</p>
      <div style="margin-top:1rem;">
        <a routerLink="/accounts">View Accounts →</a>
      </div>
    </div>
  `
})
export class DashboardPage {}
