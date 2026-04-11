import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-team',
  imports: [CommonModule],
  templateUrl: './team.html',
  styleUrl: './team.scss'
})
export class Team {

  staffList = [
    { name: 'John Doe', role: 'ENA', id: '130234' },
    { name: 'Emily', role: 'ENA', id: '130236' },
    { name: 'Michael', role: 'ENA', id: '130237' },
    { name: 'Jane Smith', role: 'ENA', id: '130235' },
    { name: 'Chris Davis', role: 'ENA', id: '130238' }
  ];

  constructor(private router: Router) {}

  openShift(staffId: string) {
    this.router.navigate(['/auth/team/shift', staffId]);
  }

  goBack() {
    this.router.navigate(['/auth/dashboard']);
  }

  exportExcel() {
    // Placeholder for Excel export
    alert('Export to Excel coming soon!');
  }

  openFilters() {
    // Placeholder for filters
    alert('Filters coming soon!');
  }
}
