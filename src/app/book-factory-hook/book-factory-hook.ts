import { AfterViewInit, Component, inject, TemplateRef, viewChild } from '@angular/core';
import { BookData } from '../book/book';
import { BookFactory } from '../book-factory';

@Component({
  imports: [],
  selector: 'book-factory-hook',
  styles: ``,
  template: `
    <!-- <p>Book factory hook</p> -->
    <ng-template #bookTemplate let-title="title" let-author="author">
      <p>{{ title }} by {{ author }}</p>
    </ng-template>
  `,
})
export class BookFactoryHook implements AfterViewInit {
  private readonly bookFactory = inject(BookFactory);
  private readonly bookTemplate = viewChild.required<TemplateRef<BookData>>('bookTemplate');

  ngAfterViewInit(): void {
    this.bookFactory.registerBookTemplate(this.bookTemplate());
  }
}
