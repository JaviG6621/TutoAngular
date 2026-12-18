import { Component, OnInit } from '@angular/core';
import { CurrencyPipe, PercentPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe, PercentPipe],
  selector: 'app-compo2',
  styleUrl: './compo2.css',
  templateUrl: './compo2.html',
})
export class Compo2 implements OnInit {
  pi: number = 3.141592;
  ngOnInit(): void{}
}
