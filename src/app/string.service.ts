import { effect, Injectable, signal, SimpleChanges } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StringService {

  readonly storedMessge = signal<string>("");

  constructor() {
    performance.mark('constructor StringService');
    console.log("constructor StringService");

    effect(() => {
      performance.mark('effect StringService');
      console.log("effect StringService");
    });
  }

  ngOnDestroy(): void {
    performance.mark('StringService ngOnDestroy');
    console.log('StringService ngOnDestroy');
  }

  storeMessage(_message: string): void {
    this.storedMessge.set(_message);
  }

  async getPromiseData(): Promise<void> {
    return new Promise((resolve) => {
      resolve();
    });
  }
}
