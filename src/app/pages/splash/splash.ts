import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-splash',
  imports: [],
  template: `<div class="d-flex justify-content-center align-items-center text-center w-100 h-100" [class.bg-color]="showColors">
           <div class="logo"></div>
            </div>`,
  styleUrl: './splash.scss'
})
export class Splash {
@Input() showColors: boolean = false;
}
