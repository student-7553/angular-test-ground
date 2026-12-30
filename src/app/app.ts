import { Component } from '@angular/core';
import { Library } from './library/library';
import { LibraryManual } from './library-manual/library-manual';
import { BookFactoryHook } from './book-factory-hook/book-factory-hook';
import { DirectDomManipulation } from './direct-dom-manipulation/direct-dom-manipulation';

@Component({
  // imports: [RouterOutlet, Library, Layer12],
  imports: [Library, LibraryManual, BookFactoryHook, DirectDomManipulation],
  selector: 'app-root',
  template: `
    <library />
    <!-- <library-manual /> -->
    <book-factory-hook />
    <!-- <direct-dom-manipulation /> -->
  `,
  styles: ``,
  providers: []
})
export class App { }
