import { Component, computed, input, linkedSignal, output } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <h1 id="count">{{ count() }}</h1>
    <button (click)="increment()">Increment</button>
    <button [disabled]="decrementDisabled()" (click)="decrement()">Decrement</button>
  `,
})
export class Counter {
  startCount = input(0);
  counterUpdated = output<number>();
  count = linkedSignal(() => this.startCount());
  decrementDisabled = computed(() => this.count() <= 0);

  increment() {
    this.count.update((value) => value + 1);
    this.counterUpdated.emit(this.count());
  }
  decrement() {
    this.count.update((value) => value - 1);
    this.counterUpdated.emit(this.count());
  }
}
