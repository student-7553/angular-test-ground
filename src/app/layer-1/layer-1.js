import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { Layer12 } from '../layer-1-2/layer-1-2';
let Layer1 = class Layer1 {
};
Layer1 = __decorate([
    Component({
        imports: [Layer12],
        selector: 'app-layer-1',
        template: `
    <p>Layer1</p>
    <app-layer-1-2 />
  `,
        styles: ``,
    })
], Layer1);
export { Layer1 };
