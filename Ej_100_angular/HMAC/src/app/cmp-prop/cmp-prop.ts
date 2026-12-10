import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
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
