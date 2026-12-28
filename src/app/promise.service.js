import { __decorate } from "tslib";
import { Injectable } from '@angular/core';
import { Observable, ReplaySubject } from 'rxjs';
let PromiseService = class PromiseService {
    replaySubject = null;
    // private fetchData = defer(() => fetch('https://jsonplaceholder.typicode.com/todos/1').then((res) => res.json()));
    tempo = new Observable((obs) => {
        if (this.replaySubject) {
            return this.replaySubject.subscribe(obs);
        }
        this.replaySubject = new ReplaySubject(1);
        const sub = this.replaySubject.subscribe(obs);
        // this.fetchData.subscribe({
        //     next: (data) => { this.replaySubject!.next(data) },
        //     complete: () => { this.replaySubject!.complete() },
        //     error: (err) => { this.replaySubject!.error(err) }
        // });
        fetch('https://jsonplaceholder.typicode.com/todos/1').then((res) => res.json()).then((result) => {
            this.replaySubject.next(result);
            this.replaySubject.complete();
        }).catch((error) => this.replaySubject.error(error));
        return sub;
    });
};
PromiseService = __decorate([
    Injectable({ providedIn: 'root' })
], PromiseService);
export { PromiseService };
