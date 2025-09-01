import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  selector: 'app-accounts-list-page',
  template: `
    <div class="card">
      <h2>Accounts</h2>
      <ul>
        <li *ngFor="let a of accounts">
          <a [routerLink]="['/accounts', a.id]">
            {{a.bankName}} — {{a.accountNumberMasked}} — ₹ {{a.balance}}
          </a>
        </li>
      </ul>
    </div>
  `
})
export class AccountsListPage implements OnInit {
  accounts: any[] = [];
  constructor(private http: HttpClient) {}
  ngOnInit(): void {
    this.http.get<any[]>('/api/accounts').subscribe(res => this.accounts = res);
  }
}
