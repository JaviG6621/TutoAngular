import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';



@Component({
  imports: [RouterOutlet, CurrencyPipe, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = 'Data Binding';
  libro = {"titulo": "Hamlet", "autor": "William Shackespeare", "precio": 22.00, "stock": 10, "cantidad": 5, "imagen": '/aim-one.jpg'}

  downCantidad(libro){
    if(libro.cantidad > 0)
      libro.cantidad--;
  }

  upCantidad(libro){
    if(libro.cantidad < libro.stock){
      libro.cantidad++;
    }
  }

  getCoord(event) {
    console.log(event.clientX, event.clientY);
  }
}