import { Component, OnInit } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { Libro } from '../../modelos/libromodel';
import { LIBROS } from '../../datos/mocks';

@Component({
  imports: [UpperCasePipe],
  selector: 'app-compo1',
  styleUrl: './compo1.css',
  templateUrl: './compo1.html',
})
export class Compo1 implements OnInit{
  novelas: Libro[];

  ngOnInit(){
    this.novelas = LIBROS;
  }
}
