import { AfterViewInit, Component, ElementRef, inject, Renderer2, viewChild } from '@angular/core';

@Component({
  selector: 'direct-dom-manipulation',
  template: `
    <h2 #reference>Direct DOM manipulation:</h2>
  `,
  styles: ``,
})
export class DirectDomManipulation implements AfterViewInit {
  // private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly elementRef = viewChild.required('reference', { read: ElementRef });
  private readonly renderer2 = inject(Renderer2);

  ngAfterViewInit(): void {
    const customPElement = this.renderer2.createElement('p');
    this.renderer2.setProperty(customPElement, 'textContent', 'Appended with ElementRef');
    this.renderer2.appendChild(this.elementRef().nativeElement, customPElement);
  }
}
