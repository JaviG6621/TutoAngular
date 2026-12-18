import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Compo1 } from './componentes/compo1/compo1';
import { Compo2 } from './componentes/compo2/compo2';


@Component({
  imports: [RouterOutlet, Compo1, Compo2],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = "Directiva ngSwitch";
}
