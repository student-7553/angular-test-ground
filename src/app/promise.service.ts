import { Injectable } from '@angular/core';
import { defer, from, map, Observable, ReplaySubject, shareReplay, switchMap } from 'rxjs';
import { fromFetch } from 'rxjs/fetch';

@Injectable({ providedIn: 'root' })
export class PromiseService {

    private replaySubject: ReplaySubject<any> | null = null;

    // private fetchData = defer(() => fetch('https://jsonplaceholder.typicode.com/todos/1').then((res) => res.json()));

    readonly tempo = new Observable((obs) => {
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
            this.replaySubject!.next(result);
            this.replaySubject!.complete();
        }).catch((error) => this.replaySubject!.error(error))


        return sub;
    });

    // readonly promisedData = defer(() =>
    //     from(fetch('https://jsonplaceholder.typicode.com/todos/1'))
    // ).pipe(switchMap((res) => res.json()), shareReplay({ bufferSize: 1, refCount: false }));

}
