import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Sobre } from './sobre/sobre';
import { Contato } from './contato/contato';


export const routes: Routes = [
 { path: 'home', component: Home},
 { path: 'Sobre', component: Sobre},
 { path: 'contato', component: Contato},
];
