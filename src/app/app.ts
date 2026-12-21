import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Layer1 } from './layer-1/layer-1';

@Component({
  imports: [RouterOutlet, Layer1],
  selector: 'app-root',
  template: `
    <app-layer-1 />
    <router-outlet />
  `,
  styles: ``,
})
export class App {}
