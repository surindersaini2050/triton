import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-team-shift-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './team-shift-form.html',
  styleUrl: './team-shift-form.scss'
})
export class TeamShiftForm implements OnInit {
  staffId: string = '';
  date: string = '';
  selectedShift: string = '';
  note: string = '';
  saved: boolean = false;

  staffList: Record<string, string> = {
    '130234': 'John Doe',
    '130235': 'Jane Smith',
    '130236': 'Emily',
    '130237': 'Michael',
    '130238': 'Chris Davis',
  };

  staffName: string = '';

  shiftOptions = [
    { value: 'Morning', label: 'Morning', icon: 'bi-sunrise', color: '#E1EAF6' },
    { value: 'Evening', label: 'Evening', icon: 'bi-sunset', color: '#EDE8F6' },
    { value: 'Night', label: 'Night', icon: 'bi-moon-stars', color: '#2386cd' },
    { value: 'Off', label: 'Day Off', icon: 'bi-house', color: '#F6E8E8' },
  ];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.staffId = this.route.snapshot.paramMap.get('staffId') || '';
    this.staffName = this.staffList[this.staffId] || 'Staff Member';
    this.date = this.route.snapshot.queryParamMap.get('date') || '';
    this.selectedShift = this.route.snapshot.queryParamMap.get('shift') || '';
  }

  selectShift(value: string) {
    this.selectedShift = value;
  }

  onSave() {
    if (!this.selectedShift) return;
    this.saved = true;
    setTimeout(() => {
      this.router.navigate(['/auth/team/shift', this.staffId]);
    }, 1200);
  }

  goBack() {
    this.router.navigate(['/auth/team/shift', this.staffId]);
  }

  getShiftColor(value: string): string {
    return this.shiftOptions.find(s => s.value === value)?.color || '#eee';
  }
}
