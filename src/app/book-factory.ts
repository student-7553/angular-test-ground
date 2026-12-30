import { ComponentRef, createComponent, EnvironmentInjector, inject, Injectable, TemplateRef, ViewContainerRef } from '@angular/core';
import { Book, BookData } from './book/book';

@Injectable({ providedIn: "root" })
export class BookFactory {
    private nextId = 4;
    private readonly environmentInjector = inject(EnvironmentInjector);
    private bookTemplate: TemplateRef<BookData> | null = null;

    registerBookTemplate(template: TemplateRef<BookData>): void {
        this.bookTemplate = template;
    }

    getBookTemplate(): TemplateRef<BookData> | null {
        return this.bookTemplate;
    }

    createBookAndAppend(isTemplate: boolean, host: ViewContainerRef): ComponentRef<Book> {

        // index?: number;
        // injector?: Injector;
        // ngModuleRef?: NgModuleRef$1<unknown>;
        // environmentInjector?: EnvironmentInjector | NgModuleRef$1<unknown>;
        // projectableNodes?: Node[][];
        // directives?: (Type$1<unknown> | DirectiveWithBindings<unknown>)[];
        // bindings?: Binding[];
        // onError?: (error: Error, context: ErrorDetails) => void;
        const bookRef = host.createComponent(Book, {

        });
        const id = this.nextId++;
        bookRef.setInput('bookData', {
            title: `Book${id}`,
            author: `Random Author ${id}`,
        });
        return bookRef;
    }

    createBook(): ComponentRef<Book> {

        // Todo: look at the createComponent options
        const newBook = createComponent(Book, {
            environmentInjector: this.environmentInjector,
        });
        const id = this.nextId++;
        newBook.setInput('bookData', {
            title: `Book${id}`,
            author: `Random Author ${id}`,
        });
        return newBook;
    }
}
