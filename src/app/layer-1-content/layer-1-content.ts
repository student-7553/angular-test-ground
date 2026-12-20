import { Component, SimpleChanges } from '@angular/core';
import { Layer2 } from '../layer-2/layer-2';

@Component({
  imports: [Layer2],
  selector: 'layer-1-content',
  template: `
  <p>Layer1Content</p>
  <app-layer-2 />
  `,
  styles: ``,
})
export class Layer1Content {
  ngDoCheck(): void {
    console.log('Layer1Content ngDoCheck');
  }
}
