import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  showPassword: boolean = false;
  email = '';
  password = '';

  constructor(
    private router: Router,
  ) { }

  onSubmit() {
    if (this.email && this.password) {
      localStorage.setItem('login', 'true');
      this.router.navigateByUrl('/auth/dashboard');
    }
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}
