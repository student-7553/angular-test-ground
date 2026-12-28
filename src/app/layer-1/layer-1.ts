import { Component } from '@angular/core';
import { Layer12 } from '../layer-1-2/layer-1-2';
import { Layer22 } from '../layer-2-2/layer-2-2';
import { ENDPOINT_URL } from '../endpoint-url.token';
import { AbstractEndpointHandler } from '../abstract-endpoint-handler';
import { EndpointHandler } from '../endpoint-handler';

@Component({
  imports: [Layer12],
  selector: 'app-layer-1',
  template: `
    <p>Layer1</p>
    <app-layer-1-2 />
  `,
  styles: ``,
  providers: [
    { provide: ENDPOINT_URL, useValue: 'https://example.com/api/layer-1' },
    { provide: AbstractEndpointHandler, useClass: EndpointHandler },
  ],
})
export class Layer1 { }
