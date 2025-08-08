import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Splash } from './pages/splash/splash';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, Splash],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
loader: boolean = true;

constructor() {
  setTimeout(()=>{
    this.loader = false
  },1000)
}
}
