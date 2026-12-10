import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Compo1 } from './componentes/compo1/compo1';

@Component({
  imports: [RouterOutlet, Compo1],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = "Hola Mundo Pedazo de Mierda Retrasado mental";
}
