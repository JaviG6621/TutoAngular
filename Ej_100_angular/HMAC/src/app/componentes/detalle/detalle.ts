import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import{ Libro } from '../../modelos/libromodel';
import { LIBROS } from '../../datos/mocks';

@Component({
  imports: [],
  selector: 'app-detalle',
  styleUrl: './detalle.css',
  templateUrl: './detalle.html',
})
export class Detalle implements OnInit {
  libro: Libro;
  constructor( private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.paramMap.subscribe((params: ParamMap) => {
      const rawId = params.get('id');
      const id = rawId ? Number(rawId) : NaN;
      this.libro = LIBROS.find((item) => item.id === id);
    });
  }
} 
