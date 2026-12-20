import { Component, effect, inject, signal } from '@angular/core';
import { StringService } from '../string.service';
import { Layer2 } from '../layer-2/layer-2';
import { Layer22 } from '../layer-2-2/layer-2-2';

@Component({
  imports: [Layer2, Layer22],
  selector: 'app-layer-1',
  template: `
    <p>Layer1</p>
    <app-layer-2 [combined]="combined()" />
    <app-layer-2-2 />

    <button type="button" (click)="onButtonClick()">Click me</button>

    <div (mouseenter)="onHover()" [style]="'color: red; padding: 8px'">Hover me: {{ hoverCount() }}</div>
  `,
  styles: ``,
})
export class Layer1 {
  stringService = inject(StringService);

  tempo = signal<string>("tempo");
  pop = signal<string>("pop");
  combined = signal<string>("");
  hoverCount = signal<number>(0);


  constructor() {
    // this.stringService.getPromiseData().then(() => {
    //   this.pop.set("pop2");
    // });

    effect(() => {
      // Figure out when this rung
      performance.mark('Layer1 effect');
      console.log("Layer1 effect");
      const currentTempo = this.tempo();
      const currentPop = this.pop();
      this.combined.set(currentTempo + currentPop);
      // this.stringService.storeMessage(currentTempo + currentPop);
    });

  }

  onButtonClick(): void {
    console.log('Layer1 onButtonClick');
    this.pop.update((current) => current + '!');
  }

  onHover(): void {
    this.hoverCount.update((current) => current + 1);
  }

  ngDoCheck(): void {
    console.log('Layer1 ngDoCheck');
  }

}
