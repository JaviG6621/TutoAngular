import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CurrencyPipe } from '@angular/common';



@Component({
  imports: [RouterOutlet, CurrencyPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = 'Data Binding';
  libro = {"titulo": "Hamlet", "autor": "William Shackespeare", "precio": 22.00, "stock": 5, "cantidad": 0, "imagen": '/aim-onemptied.jpg'}
}