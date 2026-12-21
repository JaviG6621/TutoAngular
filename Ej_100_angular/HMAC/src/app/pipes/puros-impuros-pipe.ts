import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'purosImpuros',
  pure: false,
})
export class PurosImpurosPipe implements PipeTransform {
  transform(cadena: any[]): number {
    return cadena.length;
  }
}
