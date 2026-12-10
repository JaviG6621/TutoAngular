import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-cmp-prop',
  styleUrl: './cmp-prop.css',
  templateUrl: './cmp-prop.html',
})
export class CmpProp {
  title = "Mongolo de Mierda";
  ponFondo = true;
  mostrar = true;
  habilitar = false;
  referencia = "http://www.google.com"
}
