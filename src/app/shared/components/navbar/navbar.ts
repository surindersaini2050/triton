import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  navItems = [
    { id: 'dashboard', icon: 'bi-slack', label: 'Dashboard', route: '/auth/dashboard' },
    { id: 'menu', icon: 'bi-list', label: 'Menu', route: null },
    { id: 'team', icon: 'bi-people', label: 'Workforce Index', route: '/auth/team' },
    { id: 'settings', icon: 'bi-gear', label: 'Settings', route: null },
  ];
}
