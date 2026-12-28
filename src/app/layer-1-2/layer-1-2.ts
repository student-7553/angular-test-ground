import { Component } from '@angular/core';
import { ENDPOINT_URL } from '../endpoint-url.token';
import { AbstractEndpointHandler } from '../abstract-endpoint-handler';
import { EndpointHandler } from '../endpoint-handler';

@Component({
  selector: 'app-layer-1-2',
  template: `<p>Layer1-2</p>`,
  styles: ``,
  providers: [
    { provide: ENDPOINT_URL, useValue: 'https://example.com/api/layer-1-2' },
    { provide: AbstractEndpointHandler, useClass: EndpointHandler },
  ],
})
export class Layer12 {}
