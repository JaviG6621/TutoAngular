import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {FormsModule } from '@angular/forms';

@Component({
  imports: [RouterOutlet, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = "Directiva ngSwitch";
  nombre = '';
  nombre2 = '';
  
  cambiaNombre(){
    this.nombre = this.nombre.toLowerCase();
    this.nombre2 = this.nombre2.toUpperCase()
  }

  cambiaNombre2(){
    this.nombre = this.nombre.toUpperCase();
    this.nombre2 = this.nombre2.toLowerCase()
  }
}
