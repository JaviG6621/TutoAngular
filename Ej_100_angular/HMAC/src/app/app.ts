import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';



@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = 'Animación';
  estado: string = 'inactivo';
  cambio: string = 'manana';

  cambioEstado(){
    this.estado = (this.estado === 'activo') ? 'inactivo' : 'activo';
  }

  cambiaColor(){
    this.cambio = (this.cambio === 'cubo') ? 'manana' : 'cubo';
  }
}