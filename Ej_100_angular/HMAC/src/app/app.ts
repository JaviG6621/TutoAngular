import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PurosImpurosPipe } from './pipes/puros-impuros-pipe';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';



@Component({
  imports: [RouterOutlet, FormsModule, PurosImpurosPipe, DatePipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  title = "Pipes personalizados";
  fechas: Date[] = [];
  anadirFecha(){
    this.fechas.push(new Date());
  }
}
