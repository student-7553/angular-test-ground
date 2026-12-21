import { Component } from '@angular/core';
import { Layer2 } from '../layer-2/layer-2';
import { Layer22 } from '../layer-2-2/layer-2-2';

@Component({
  imports: [Layer2, Layer22],
  selector: 'app-layer-1',
  template: `
    <p>Layer1</p>
    <app-layer-2 />
    <app-layer-2-2 />
  `,
  styles: ``,
})
export class Layer1 {}
