import { Component } from '@angular/core';

@Component({
  selector: 'app-firstcomponent',
  // standalone: true,
  imports: [],
  templateUrl: './firstcomponent.html',
  styleUrl: './firstcomponent.css',
})
export class Firstcomponent {

  count = 0;

  handleIncrement() {
    this.count++;
  }

  handleDecrement() {
    if (this.count > 0) {
      this.count--;
    }
  }

  handleReset() {
    this.count = 0;
  }
}
