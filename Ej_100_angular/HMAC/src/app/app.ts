import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DatePipe, UpperCasePipe } from '@angular/common';


@Component({
  imports: [RouterOutlet, DatePipe, UpperCasePipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = "Directiva ngSwitch";
  fecha1 = new Date(1988, 3, 15);
  idFormatoFecha = true;

  get formatoFecha(){
    return this.idFormatoFecha ? "shortDate" : "fullDate";
  }

  cambiarFormatoFecha(){
    this.idFormatoFecha = !this.idFormatoFecha;
  }
}
