import { Component, ElementRef, inject, viewChild, viewChildren, ViewContainerRef, ViewRef } from '@angular/core';
import { Book } from '../book/book';
import { BookFactory } from '../book-factory';
import { consumerPollProducersForChange } from '@angular/core/primitives/signals';

@Component({
  imports: [Book],
  selector: 'library',
  template: `

    <h2>Library:</h2>
    <button type="button" (click)="addBook()">Add Component book</button>

    <book [bookData]="{ title: 'Book1', author: 'Random Author 1' }" />
    <book [bookData]="{ title: 'Dune', author: 'Frank Herbert' }" />
    <book [bookData]="{ title: 'Secret History', author: 'unknown' }" />

    <!-- becomes a comment on the DOM -->
    <ng-container #insertRef >
      <p> test </p>
    </ng-container>

    <div #divRef >Random div</div>

  `,
  styles: ``,
  providers: [
  ],
})
export class Library {
  private readonly bookFactory = inject(BookFactory);

  // Uses the template reference to get ViewContainerRef.
  // ViewContainerRef is only references to that location on that view
  private readonly insertRef = viewChild.required('insertRef', { read: ViewContainerRef });
  // private readonly divRef = viewChild.required('divRef', { read: ViewContainerRef });


  // Host references
  readonly libraryHostContainerRef = inject(ViewContainerRef);

  // readonly libraryHostRef = inject(ViewRef);


  addTemplateBook(): void {
    //
  }

  addBook(): void {

    // libraryHostContainerRef.
    console.log(this.libraryHostContainerRef.length);
    console.log(this.libraryHostContainerRef.get(0));
    // console.log(this.insertRef());
    const bookRef = this.bookFactory.createBookAndAppend(false, this.insertRef());

    bookRef.setInput("bookData", {
      title: "test",
      author: "test"
    });

    // this.libraryHostRef.destroy();

    // bookRef.destroy()
    // this.bookFactory.createBookAndAppend(false, this.divRef());
  }
}
