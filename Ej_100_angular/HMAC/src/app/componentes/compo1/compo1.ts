import { Component, OnInit } from '@angular/core';
import { LIBROS } from '../../datos/mocks';
import { Libro } from '../../modelos/libromodel';


@Component({
  imports: [],
  selector: 'app-compo1',
  styleUrl: './compo1.css',
  templateUrl: './compo1.html',
})
export class Compo1 {
  libros: Libro[];

  ngOnInit(){
    this.libros = LIBROS;
  }
}
