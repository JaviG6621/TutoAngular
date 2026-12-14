import { Component, Input, Output, EventEmitter, AfterContentChecked } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-compo1',
  styleUrl: './compo1.css',
  templateUrl: './compo1.html',
})
export class Compo1 {
  @Input() valor1: string;
  @Input() valor2: string;
  aux1: number;
  aux2: number;

  @Output()
  envRes: EventEmitter<number> = new EventEmitter<number>;
  ngAfterContentChecked(){
    this.aux1 = parseFloat(this.valor1);
    this.aux2 = parseFloat(this.valor2);
  }
  suma(){this.envRes.emit(this.aux1 + this.aux2)}
  resta(){this.envRes.emit(this.aux1 - this.aux2)}
  multiplica(){this.envRes.emit(this.aux1 * this.aux2)}
  divide(){this.envRes.emit(this.aux1 / this.aux2)}
}
