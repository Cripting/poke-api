import { Routes } from '@angular/router';
import { PokemonComponent } from './pokemon/pokemon.component';

export const routes: Routes = [
    {
        component: PokemonComponent, path: ''
    },
    {
        path: '**', redirectTo: '', pathMatch: 'full'
    }
];
