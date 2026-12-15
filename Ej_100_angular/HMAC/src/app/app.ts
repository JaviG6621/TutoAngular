import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
  imports: [RouterOutlet, NgClass],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = "Hola Mundo Pedazo de Mierda Retrasado mental";
  grupo1 = false;
  grupo2 = false;
  subgrupo11 = false;
  subgrupo12 = false;
  subgrupo21 = false;
  subgrupo22 = false;
}
