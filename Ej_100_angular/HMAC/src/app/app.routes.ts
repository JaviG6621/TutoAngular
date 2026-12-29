import { Routes } from '@angular/router';
import { App } from './app';
import { Compo1 } from './componentes/compo1/compo1';
import { Compo2 } from './componentes/compo2/compo2';
import { Compo3 } from './componentes/compo3/compo3';


export const routes: Routes = [
    {path: 'libros', component: Compo1},
    {path: 'autores', component: Compo2},
    {path: '', redirectTo: '/libros', pathMatch: 'full'},
    {path: '**', component: Compo3}
];
