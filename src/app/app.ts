import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Layer1 } from './layer-1/layer-1';
import { Layer1Content } from './layer-1-content/layer-1-content';

@Component({
  imports: [RouterOutlet, Layer1, Layer1Content],
  selector: 'app-root',
  template: `
    <app-layer-1>
    </app-layer-1>
    <!-- <layer-1-content/> -->
    <router-outlet />
  `,
  styles: ``,
})
export class App {
  ngDoCheck(): void {
    console.log('App ngDoCheck');
  }
}
