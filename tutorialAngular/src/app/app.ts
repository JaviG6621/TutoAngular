import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  holaMensaje: string;
  constructor(){
    this.holaMensaje = "Hola, desde el componente"
  }
  sayHola(){
    alert("Hola desde el metodo");
  }
}
