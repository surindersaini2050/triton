import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  dashboardCards = [
    { id: 'plan', icon: 'bi-lightbulb-fill', label: 'Plan', description: 'Off Duties Shift Planning Ward Close', bgColor: '#EDE8F6', route: '/auth/team' },
    { id: 'approval', icon: 'bi-hand-thumbs-up-fill', label: 'Approval', description: 'Dashboard Approval Duty Approval', bgColor: '#E1EAF6', route: null },
    { id: 'reports', icon: 'bi-file-earmark-text-fill', label: 'Reports', description: 'Detailed Reports', bgColor: '#F6E8E8', route: null },
    { id: 'unit', icon: 'bi-gear-fill', label: 'Unit Structure', description: 'Planning History Request Change delegate', bgColor: '#E1F0EB', route: null },
    { id: 'actual', icon: 'bi-pencil-square', label: 'Actual', description: 'Surveillance Off Duty Changes', bgColor: '#F3F1E4', route: null },
  ];

  constructor(private router: Router) {}

  navigateTo(route: string | null) {
    if (route) this.router.navigate([route]);
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
