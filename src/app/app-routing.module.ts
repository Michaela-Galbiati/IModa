import { Routes, RouterModule } from '@angular/router';
import { PgprincComponent } from './pgprinc/pgprinc.component';
import { InfantilComponent } from './infantil/infantil.component';
import { MasculinoComponent } from './masculino/masculino.component';
import { FemininoComponent } from './feminino/feminino.component';

const routes: Routes = [
  { path: '', component: PgprincComponent, pathMatch: 'full', title: 'IModa | Guia de estilo' },
  { path: 'infantil', component: InfantilComponent, title: 'Moda infantil | IModa' },
  { path: 'feminino', component: FemininoComponent, title: 'Moda feminina | IModa' },
  { path: 'masculino', component: MasculinoComponent, title: 'Moda masculina | IModa' },
  { path: '**', redirectTo: '' }
];

export const routing = RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' });
