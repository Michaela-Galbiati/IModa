import { Routes, RouterModule } from '@angular/router';
import { PgprincComponent } from './pgprinc/pgprinc.component';
import { InfantilComponent } from './infantil/infantil.component';
import { MasculinoComponent } from './masculino/masculino.component';
import { FemininoComponent } from './feminino/feminino.component';

import { ExplorePage, FavoritesPage, GuidePage, LookPage, SeasonPage } from './editorial/editorial-pages';

import { SeasonStudioPage } from './editorial/season-studio';

const routes: Routes = [
  { path: '', component: PgprincComponent, pathMatch: 'full', title: 'IModa | Guia de estilo' },
  { path: 'infantil', component: InfantilComponent, title: 'Moda infantil | IModa' },
  { path: 'feminino', component: FemininoComponent, title: 'Moda feminina | IModa' },
  { path: 'masculino', component: MasculinoComponent, title: 'Moda masculina | IModa' },
  { path: 'explorar', component: ExplorePage, title: 'Explorar inspirações | IModa' },
  { path: 'favoritos', component: FavoritesPage, title: 'Meus favoritos | IModa' },
  { path: 'guia', component: GuidePage, title: 'Guia de estilo | IModa' },
  { path: 'estacoes/:id', component: SeasonStudioPage, title: 'Edições e atelier | IModa' },
  { path: 'look/:id', component: LookPage, title: 'Detalhe de inspiração | IModa' },
  { path: ':collection/:season', component: SeasonPage, title: 'Lookbook sazonal | IModa' },
  { path: '**', redirectTo: '' }
];

export const routing = RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' });

