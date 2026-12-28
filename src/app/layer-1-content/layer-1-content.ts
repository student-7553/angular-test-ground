import { Component } from '@angular/core';
import { Layer12 } from '../layer-1-2/layer-1-2';

@Component({
  imports: [Layer12],
  selector: 'layer-1-content',
  template: `
    <p>Layer1Content</p>
    <app-layer-1-2 />
  `,
  styles: ``,
})
export class Layer1Content {}
