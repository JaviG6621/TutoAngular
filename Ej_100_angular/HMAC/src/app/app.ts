import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CmpProp } from './cmp-prop/cmp-prop';


@Component({
  imports: [RouterOutlet, CmpProp],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = "Hola Mundo Pedazo de Mierda Retrasado mental";
}
