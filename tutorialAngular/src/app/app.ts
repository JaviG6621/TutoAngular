import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Pedidos } from './pedidos/pedidos';

@Component({
  imports: [RouterOutlet, Pedidos],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}