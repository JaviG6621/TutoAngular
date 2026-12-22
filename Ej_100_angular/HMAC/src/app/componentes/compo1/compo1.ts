import { Component, OnInit } from '@angular/core';
import { UpperCasePipe } from '@angular/common';

@Component({
  imports: [UpperCasePipe],
  selector: 'app-compo1',
  styleUrl: './compo1.css',
  templateUrl: './compo1.html',
})
export class Compo1 implements OnInit{
  libros = [{
    "id": "1",
    "titulo": "El Quijote",
    "autor": "Cervantes",
  },{
    "id": "2",
    "titulo": "El Hobbit",
    "autor": "Tolken",
  }]

  ngOnInit(){}
}
