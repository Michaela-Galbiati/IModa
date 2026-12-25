import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { map } from 'rxjs';
import { COLLECTIONS, SEASONS, gallery, SeasonId } from './catalog';
import { LookCardComponent } from './look-card.component';

export const SEASON_STYLES: Record<SeasonId, { number: string; title: string; subtitle: string; colors: readonly string[]; materials: string; ideas: readonly string[] }> = {
  primavera: { number: '01', title: 'Florescer', subtitle: 'Tons botânicos, movimento e leveza', colors: ['#A85E79','#D6B9E4','#A4B79D','#F8E2D0'], materials: 'Viscose, algodão e linho leve', ideas: ['Blusa em tom suave + calça clara + tênis neutro', 'Camada floral + base neutra + bolsa de tecido', 'Peça lavanda + verde sálvia + acessório natural'] },
  verao: { number: '02', title: 'Sob o sol', subtitle: 'Azul profundo, coral e amarelo solar', colors: ['#1555A0','#EC775E','#F6CD64','#F9F4E4'], materials: 'Linho, algodão e fibras respiráveis', ideas: ['Linho branco + azul cobalto + sandália confortável', 'Amarelo solar + bege claro + bolsa de palha', 'Coral + branco + camada leve para a noite'] },
  outono: { number: '03', title: 'Terra em movimento', subtitle: 'Caramelo, ferrugem e texturas naturais', colors: ['#9D4629','#CA8645','#8A6240','#E5D3B8'], materials: 'Sarja, malha e tricô leve', ideas: ['Base creme + jaqueta terracota + calçado marrom', 'Tricô caramelo + calça de sarja + camada removível', 'Tons de chocolate + bege + uma textura de destaque'] },
  inverno: { number: '04', title: 'Silêncio urbano', subtitle: 'Marinho, ameixa e azul gelo', colors: ['#253A5C','#673650','#95B1C9','#D7DDE4'], materials: 'Lã, tricô e tecidos encorpados', ideas: ['Base térmica + marinho + casaco de lã', 'Tricô ameixa + cinza + camada externa', 'Azul gelo + carvão + acessórios quentes'] }
} as const;

@Component({
  standalone: true, imports: [CommonModule, RouterModule, LookCardComponent],
  template: `
    <section class="wrap editorial-page" *ngIf="state$ | async as state; else missing" [attr.data-season]="state.season.id">
      <nav class="edition-nav" aria-label="Escolha a estação"><a *ngFor="let item of seasons" [routerLink]="['/estacoes',item.id]" [attr.data-season]="item.id" [class.current]="state.season.id === item.id" [attr.aria-current]="state.season.id === item.id ? 'page' : null">{{ item.name }}</a></nav>
      <div class="season-feature">
        <div><p class="eyebrow">IModa / edição {{ state.style.number }}</p><h1>{{ state.style.title }}<span>.</span></h1><p class="chapter-label">{{ state.season.name }} — {{ state.style.subtitle }}</p><p>{{ state.season.guide }}</p><p class="material-note">{{ state.style.materials }}</p><div class="palette" aria-label="Paleta de cores"><span *ngFor="let color of state.style.colors" [style.background]="color" [title]="color"></span></div><a class="button" routerLink="/explorar" [queryParams]="{estacao:state.season.id}">Todos os looks ↗</a></div>
        <figure><img [src]="'assets/campaigns/'+state.season.id+'-feminino-1.webp'" [alt]="'Campanha conceitual de '+state.season.name"><figcaption>Conceito visual gerado por IA · edição {{ state.style.number }}</figcaption></figure>
      </div>
      <section class="style-studio"><div><p class="eyebrow">01 / atelier de combinações</p><h2>Crie seu próprio look.</h2><p>Escolha uma ocasião: adapte a ideia ao seu guarda-roupa e ao clima da sua cidade.</p></div><div>
        <div class="studio-options" role="group" aria-label="Ocasião"><button *ngFor="let item of occasions; index as i" type="button" [attr.aria-pressed]="option === i" (click)="option = i">{{ item }}</button></div>
        <div class="studio-result" aria-live="polite"><p class="eyebrow">{{ occasions[option] }}</p><h3>{{ state.style.ideas[option] }}</h3><p>{{ state.style.materials }} · combine as cores da paleta acima.</p></div>
      </div></section>
      <p class="eyebrow">02 / três universos</p><h2 class="editorial-heading">Uma estação, muitos estilos.</h2>
      <div class="collection-grid seasonal-collections"><a *ngFor="let collection of collections" class="collection-card" [routerLink]="['/',collection.id,state.season.id]"><img [src]="'assets/campaigns/'+state.season.id+'-'+collection.id+'-2.webp'" [alt]="collection.name+' — conceito de '+state.season.name" loading="lazy"><span><small>LOOKBOOK</small><strong>{{ collection.short }} ↗</strong></span></a></div>
      <section class="style-notes"><p class="eyebrow">03 / inspiração selecionada</p><h2 class="editorial-heading">Do moodboard ao cotidiano.</h2><div class="editorial-grid"><app-look-card *ngFor="let look of state.featured" [look]="look"></app-look-card></div></section>
    </section>
    <ng-template #missing><section class="wrap editorial-page"><h1>Estação não encontrada</h1><a routerLink="/">Voltar para as edições</a></section></ng-template>
  `
})
export class SeasonStudioPage {
  readonly collections = COLLECTIONS;
  readonly seasons = SEASONS;
  readonly occasions = ['Dia a dia','Trabalho / passeio','Ocasião especial'];
  option = 0;
  readonly state$ = this.route.paramMap.pipe(map(params => {
    const season = SEASONS.find(s => s.id === params.get('id'));
    return season ? { season, style: SEASON_STYLES[season.id as SeasonId], featured: COLLECTIONS.map(c => gallery(c.id,season.id)[0]) } : null;
  }));
  constructor(private readonly route: ActivatedRoute) {}
}
