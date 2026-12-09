import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Clientes } from './pages/clientes/clientes';
import { Productos } from './pages/productos/productos';


export const routes: Routes = [
    {
        path: '',
        component: Inicio,
        pathMatch: 'full',
    },
    {
        path: 'clientes',
        component: Clientes
    },
    {
        path: 'productos',
        component: Productos
    },
    
];
