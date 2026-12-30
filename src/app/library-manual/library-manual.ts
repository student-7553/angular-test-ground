import {
  ApplicationRef,
  Component,
  ComponentRef,
  ElementRef,
  OnDestroy,
  inject,
  viewChild,
} from '@angular/core';
import { Book } from '../book/book';
import { BookFactory } from '../book-factory';

@Component({
  imports: [],
  selector: 'library-manual',
  template: `
    <h2>Library Manual:</h2>
    <button type="button" (click)="addBook()">Add book</button>
    <div #bookHost></div>
  `,
  styles: ``,
})
export class LibraryManual implements OnDestroy {
  private readonly bookFactory = inject(BookFactory);
  private readonly appRef = inject(ApplicationRef);
  private readonly bookHost = viewChild.required<ElementRef<HTMLElement>>('bookHost');
  private readonly books: ComponentRef<Book>[] = [];

  addBook(): void {
    const bookRef = this.bookFactory.createBook();
    this.appRef.attachView(bookRef.hostView);
    this.bookHost().nativeElement.appendChild(bookRef.location.nativeElement);
    bookRef.changeDetectorRef.detectChanges();
    this.books.push(bookRef);
  }

  ngOnDestroy(): void {
    for (const bookRef of this.books) {
      this.appRef.detachView(bookRef.hostView);
      bookRef.destroy();
    }
  }
}
