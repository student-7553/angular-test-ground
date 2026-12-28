import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Layer1 } from './layer-1/layer-1';
import { Layer12 } from './layer-1-2/layer-1-2';
let App = class App {
};
App = __decorate([
    Component({
        imports: [RouterOutlet, Layer1, Layer12],
        selector: 'app-root',
        template: `
    <app-layer-1 />
    <!-- <app-layer-1-2 /> -->
  `,
        styles: ``,
        providers: []
    })
], App);
export { App };
