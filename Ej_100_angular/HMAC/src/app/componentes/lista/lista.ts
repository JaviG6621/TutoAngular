import { Component } from '@angular/core';
import{ Libro } from '../../modelos/libromodel';
import { LIBROS } from '../../datos/mocks';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-lista',
  styleUrl: './lista.css',
  templateUrl: './lista.html',
})
export class Lista {
  libros: Libro[] = LIBROS;
}
