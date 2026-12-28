import { __decorate } from "tslib";
import { Component } from '@angular/core';
import { Layer12 } from '../layer-1-2/layer-1-2';
let Layer1Content = class Layer1Content {
};
Layer1Content = __decorate([
    Component({
        imports: [Layer12],
        selector: 'layer-1-content',
        template: `
    <p>Layer1Content</p>
    <app-layer-1-2 />
  `,
        styles: ``,
    })
], Layer1Content);
export { Layer1Content };
