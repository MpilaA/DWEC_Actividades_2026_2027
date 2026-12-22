import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { Formuser } from './pages/formuser/formuser';
import { NotFound } from './pages/not-found/not-found';
import { Viewuser } from './pages/viewuser/viewuser';


export const routes: Routes = [
    {path: "", pathMatch: "full", redirectTo: "home"},
    {path: "home", component: Inicio},
    {path: "newuser", component: Formuser},
    {path: "user/:id", component: Viewuser},
    {path: "updateuser/:id", component: Formuser},
    /*{path: "404", component: NotFound},
    {path: "**", component: NotFound}*/
];
