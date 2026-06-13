import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthService } from '../../services/auth.services';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {

  user: any;

  constructor(private auth: AuthService) {}

  ngOnInit(): void {

    this.auth.getProfile().subscribe({
      next: (res) => {
        this.user = res;
      },
      error: () => {
        alert('Unauthorized');
      }
    });

  }

  logout() {
    this.auth.logout();
    location.href = '/login';
  }
}