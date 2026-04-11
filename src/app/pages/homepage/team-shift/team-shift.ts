import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

interface ShiftDay {
  date: number;
  day: string;
  shift: string | null;
  shiftColor: string;
}

@Component({
  selector: 'app-team-shift',
  imports: [CommonModule],
  templateUrl: './team-shift.html',
  styleUrl: './team-shift.scss'
})
export class TeamShift implements OnInit {
  staffId: string = '';
  staffName: string = '';
  currentMonth: string = '';

  staffList: Record<string, string> = {
    '130234': 'John Doe',
    '130235': 'Jane Smith',
    '130236': 'Emily',
    '130237': 'Michael',
    '130238': 'Chris Davis',
  };

  shiftTypes = [
    { label: 'Morning', color: '#E1EAF6' },
    { label: 'Evening', color: '#EDE8F6' },
    { label: 'Night', color: '#2386cd' },
    { label: 'Off', color: '#F6E8E8' },
  ];

  days: ShiftDay[] = [];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.staffId = this.route.snapshot.paramMap.get('staffId') || '';
    this.staffName = this.staffList[this.staffId] || 'Staff Member';

    const now = new Date();
    this.currentMonth = now.toLocaleString('default', { month: 'long', year: 'numeric' });

    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const shifts = ['Morning', 'Evening', 'Night', 'Off', 'Morning', 'Morning', 'Off'];
    const colors: Record<string, string> = {
      'Morning': '#E1EAF6', 'Evening': '#EDE8F6', 'Night': '#2386cd', 'Off': '#F6E8E8'
    };

    this.days = Array.from({ length: daysInMonth }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth(), i + 1);
      const shift = shifts[i % shifts.length];
      return {
        date: i + 1,
        day: dayNames[d.getDay()],
        shift,
        shiftColor: colors[shift]
      };
    });
  }

  openShiftForm(day: ShiftDay) {
    this.router.navigate(['/auth/team/shift-form', this.staffId], {
      queryParams: { date: day.date, shift: day.shift }
    });
  }

  goBack() {
    this.router.navigate(['/auth/team']);
  }
}
