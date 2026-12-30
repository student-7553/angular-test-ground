import { Component, input } from '@angular/core';

export interface BookData {
  title: string;
  author: string;
}

@Component({
  imports: [],
  selector: 'book',
  styles: ``,
  template: ` <p>{{ bookData().title }} by {{ bookData().author }}</p> `,
})
export class Book {
  readonly bookData = input.required<BookData>();
}
