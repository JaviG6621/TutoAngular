import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';

@Component({
  imports: [RouterOutlet, FormsModule, NgClass],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = "Directiva ngSwitch";
  mostrar = false;
  numeros: number[] = [1,2,3,4,5,6];
  pares: boolean = true;
  impares: boolean = true;
  colorPar = 'blue';
  colorImpar = 'red';
  clActividad(valor){
    let classes = {activo: valor, inactivo: !valor};
    return classes
  }
}
