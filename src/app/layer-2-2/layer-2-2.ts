import { Component, effect, input, signal } from '@angular/core';

@Component({
  selector: 'app-layer-2-2',
  template: `<p>Layer2-2</p>`,
  styles: ``,
})
export class Layer22 {



  constructor() {
    performance.mark('Layer2-2 constructor');
  }

  ngDoCheck(): void {
    console.log('Layer2-2 ngDoCheck');
  }

}
