import { Component, OnInit } from '@angular/core';
import { DatePipe, UpperCasePipe, LowerCasePipe } from '@angular/common';

@Component({
  imports: [DatePipe, UpperCasePipe, LowerCasePipe],
  selector: 'app-compo1',
  styleUrl: './compo1.css',
  templateUrl: './compo1.html',
})
export class Compo1 implements OnInit{
  fecha: Date = new Date(1988, 3, 15, 12, 30, 15);

  ngOnInit(): void{}
}
