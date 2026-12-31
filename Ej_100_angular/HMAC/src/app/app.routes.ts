import { Routes } from '@angular/router';
import { Compo1 } from './componentes/compo1/compo1';
import { Compo2 } from './componentes/compo2/compo2';
import { Compo3 } from './componentes/compo3/compo3';
import { Detalle } from './componentes/detalle/detalle';
import { Imagenes } from './componentes/imagenes/imagenes';
import { Opiniones } from './componentes/opiniones/opiniones';


export const routes: Routes = [
    {path: 'libros', component: Compo1},
    {path: 'libros/:id', component: Detalle,
        children: [
            {path: 'imagenes', component: Imagenes},
            {path: 'opiniones', component: Opiniones},
            {path: '', redirectTo: 'imagenes', pathMatch: 'full'},
        ]
    },
    {path: 'autores', component: Compo2},
    {path: '', redirectTo: '/libros', pathMatch: 'full'},
    {path: '**', component: Compo3}
];
