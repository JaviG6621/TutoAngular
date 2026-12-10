import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-compo1',
  styleUrl: './compo1.css',
  templateUrl: './compo1.html',
})
export class Compo1 {
  texto: string;
  saludar(){
    this.texto = "Comeme los collons";
  }
}
