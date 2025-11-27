import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Firstcomponent } from './MyComponent/firstcomponent/firstcomponent';

@Component({
  selector: 'app-root',
  imports: [Firstcomponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('AngularApp');
}
