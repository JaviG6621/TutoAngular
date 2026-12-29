import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LIBROS } from './datos/mocks';
import { Libro } from './modelos/libromodel';


@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  title = 'Routing';

  ngOnInit(){}
}