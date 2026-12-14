import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Compo1 } from './componentes/compo1/compo1';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [RouterOutlet, Compo1, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = "Hola Mundo Pedazo de Mierda Retrasado mental";
  salidaPadre: string = "";
}
