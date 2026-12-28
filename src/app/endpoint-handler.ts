import { inject, Injectable } from '@angular/core';
import { AbstractEndpointHandler } from './abstract-endpoint-handler';
import { ENDPOINT_URL } from './endpoint-url.token';

@Injectable()
export class EndpointHandler implements AbstractEndpointHandler {
  private readonly endpointUrl = inject(ENDPOINT_URL);

  call(): string {
    const response = `Dummy response from ${this.endpointUrl}`;
    console.log(response);
    return response;
  }
}
