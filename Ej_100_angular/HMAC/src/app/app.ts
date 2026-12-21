import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  imports: [RouterOutlet, AsyncPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = 'Async Pipes';
  promiseData: Promise<string>;
  observableData: Observable<string>;

  getPromise() {
    return new Promise<string>((resolve) => {
      setTimeout(() => {
        resolve('timer1 finalizado');
      }, 2000);
    });
  }

  getObservable() {
    return new Observable<string>((observer) => {
      setTimeout(() => {
        observer.next('timer2 finalizado');
      }, 4000);
    });
  }

  
    constructor() {
    this.promiseData = this.getPromise();
    this.observableData = this.getObservable();
  }
}