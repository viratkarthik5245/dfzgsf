import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'app-account-detail-page',
  template: `
    <div class="card">
      <h2>Account Details</h2>
      <pre>{{account | json}}</pre>
      <h3>Statements</h3>
      <pre>{{statements | json}}</pre>
    </div>
  `
})
export class AccountDetailPage implements OnInit {
  account: any;
  statements: any[] = [];
  constructor(private route: ActivatedRoute, private http: HttpClient) {}
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.http.get<any>(`/api/accounts/${id}`).subscribe(res => this.account = res);
    this.http.get<any[]>(`/api/accounts/${id}/statements`).subscribe(res => this.statements = res);
  }
}
