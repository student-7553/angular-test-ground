import { effect, Injectable, signal, SimpleChanges } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class BooleanService {

  readonly storedBoolean = signal<boolean>(false);

  constructor() {
    performance.mark('constructor BooleanService');
    console.log("constructor BooleanService");

    effect(() => {
      performance.mark('effect BooleanService');
      console.log("effect BooleanService");
    });
  }

  ngOnDestroy(): void {
    performance.mark('BooleanService ngOnDestroy');
    console.log('BooleanService ngOnDestroy');
  }
}
