import { inject, Injectable } from '@angular/core';
import { ENDPOINT_URL } from './endpoint-url.token';

@Injectable()
export class EndpointHandler {
  private readonly endpointUrl = inject(ENDPOINT_URL);

  call(): string {
    const response = `Dummy response from ${this.endpointUrl}`;
    console.log(response);
    return response;
  }
}
