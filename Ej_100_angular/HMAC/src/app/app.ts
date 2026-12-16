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
  color = 'blue';
  hayLetraGrande: boolean = false;
  hayColorFondo: boolean = false;
  hayLetraColor: boolean = false;
  hayLetraItalica: boolean = false;

  defineEstilos(){
    let styles = {
      'font-size': this.hayLetraGrande ? '300%' : 'initial',
      'background-color': this.hayColorFondo ? '#58FA58' : '#FFFFFF',
      'color': this.hayLetraColor ? 'red' : 'black',
      'font-style': this.hayLetraItalica ? 'italic' : 'normal',
    };
    return styles
  }
}
