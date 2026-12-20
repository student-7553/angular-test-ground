import { Component, effect, input, signal } from '@angular/core';

@Component({
  selector: 'app-layer-2',
  template: `<p>Layer2</p>`,
  styles: ``,
})
export class Layer2 {

  combined = input<string>();

  // linked signal will prob work tbh
  private readonly innerCombined = signal({
    combine: "",
    counter: 0
  });


  constructor() {
    performance.mark('Layer2 constructor');

    effect(() => {
      performance.mark('Layer2 effect');
      const currentCombined = this.combined();
      const currentInnerCombined = this.innerCombined();

      console.log('Layer2 effect', currentCombined, currentInnerCombined);

      if (currentCombined !== currentInnerCombined.combine) {
        this.innerCombined.set({ counter: 0, combine: currentCombined as string });
        return;
      }

      if (currentInnerCombined.counter < 3) {
        this.innerCombined.update((pre) => { return { ...pre, counter: pre.counter + 1 } });
      }

    })
  }

  ngOnInit() {
    console.log("Layer2 init", this.combined());
  }

  ngDoCheck(): void {
    console.log('Layer2 ngDoCheck');
  }

}
