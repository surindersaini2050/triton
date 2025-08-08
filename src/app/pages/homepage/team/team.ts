import { Component } from '@angular/core';

@Component({
  selector: 'app-team',
  imports: [],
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

}
