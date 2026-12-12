import { Component, Attribute, HostListener } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-compo1',
  styleUrl: './compo1.css',
  templateUrl: './compo1.html',
})
export class Compo1 {
  ContaClick: number = 0;
  ContaOver: number = 0;
  constructor(@Attribute('miAtributo') atributo){
    console.log(atributo)
  }
  @HostListener('click', ['$event'])
  onHostClick($event: Event){
    console.log('click en app' + event);
    this.ContaClick += 1;
  }

  @HostListener('mouseover', ['$event'])
  onMouseOver($event: Event){
    console.log('mouseover' + event);
    this.ContaOver += 1;
  }
}
