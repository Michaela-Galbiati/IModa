import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { map } from 'rxjs';
import { COLLECTIONS, SEASONS, LOOKS, findLooks, gallery } from './catalog';
import { FavoritesService } from './favorites.service';
import { LookCardComponent } from './look-card.component';

@Component({
  standalone: true, imports: [CommonModule, RouterModule, LookCardComponent],
  template: `
    <section class="wrap editorial-page">
      <p class="eyebrow">Catálogo editorial · {{ total }} referências</p>
      <h1>Explore seu estilo.</h1><p class="page-lead">Busque uma inspiração por coleção, estação ou tema. Salve as referências que quiser revisitar.</p>
      <ng-container *ngIf="state$ | async as state">
        <form class="filter-panel" (submit)="search($event, query.value, collection.value, season.value)">
          <div><label for="query">Buscar inspiração</label><input #query id="query" type="search" [value]="state.query" placeholder="Ex.: inverno, texturas"></div>
          <div><label for="collection">Coleção</label><select #collection id="collection" ><option value="" [selected]="state.collection === ''">Todas</option><option *ngFor="let item of collections" [value]="item.id" [selected]="state.collection === item.id">{{ item.short }}</option></select></div>
          <div><label for="season">Estação</label><select #season id="season" ><option value="" [selected]="state.season === ''">Todas</option><option *ngFor="let item of seasons" [value]="item.id" [selected]="state.season === item.id">{{ item.name }}</option></select></div>
          <button class="action-button" type="submit">Filtrar</button><a class="text-link" routerLink="/explorar">Limpar filtros</a>
        </form>
        <p class="result-count" role="status">{{ state.looks.length }} inspirações encontradas</p>
        <div class="editorial-grid" *ngIf="state.looks.length; else empty"><app-look-card *ngFor="let look of state.looks" [look]="look"></app-look-card></div>
        <ng-template #empty><div class="empty-state"><h2>Nenhuma inspiração encontrada</h2><p>Tente uma busca mais curta ou retire os filtros.</p><a routerLink="/explorar" class="text-link">Ver todas as referências</a></div></ng-template>
      </ng-container>
    </section>
  `
})
export class ExplorePage {
  readonly collections = COLLECTIONS;
  readonly seasons = SEASONS;
  readonly total = LOOKS.length;
  readonly state$ = this.route.queryParamMap.pipe(map(params => {
    const query = params.get('q') || '';
    const collection = COLLECTIONS.some(value => value.id === params.get('colecao')) ? params.get('colecao')! : '';
    const season = SEASONS.some(value => value.id === params.get('estacao')) ? params.get('estacao')! : '';
    return { query, collection, season, looks: findLooks(query, collection, season) };
  }));
  constructor(private readonly route: ActivatedRoute, private readonly router: Router) {}
  search(event: Event, query: string, collection: string, season: string): void {
    event.preventDefault();
    void this.router.navigate(['/explorar'], { queryParams: { q: query.trim() || null, colecao: collection || null, estacao: season || null } });
  }
}

@Component({
  standalone: true, imports: [CommonModule, RouterModule, LookCardComponent],
  template: `
    <section class="wrap editorial-page">
      <ng-container *ngIf="state$ | async as state; else missing">
        <a class="text-link" [routerLink]="['/',state.collection.id]">← {{ state.collection.name }}</a>
        <div class="editorial-hero season-spread" [attr.data-season]="state.season.id">
          <div><p class="eyebrow">{{ state.collection.name }} · Lookbook sazonal</p><h1>{{ state.season.name }}</h1><p class="editorial-theme">{{ state.season.theme }}</p><p class="page-lead">{{ state.season.guide }} {{ state.collection.guide }}</p></div>
          <figure><img [src]="'assets/' + state.looks[0].image" [alt]="'Referência da coleção ' + state.collection.short + ' de ' + state.season.name"><figcaption>01 / {{ state.collection.short }} · {{ state.season.name }}</figcaption></figure>
        </div>
        <aside class="editorial-panel season-notes"><h2>Experimente nesta estação</h2><ol><li *ngFor="let prompt of state.season.prompts">{{ prompt }}</li></ol></aside>
        <h2 class="editorial-heading">{{ state.looks.length }} inspirações da estação</h2>
        <div class="editorial-grid magazine-grid"><app-look-card *ngFor="let look of state.looks" [look]="look"></app-look-card></div>
        <h2 class="editorial-heading">Outras estações da coleção</h2>
        <a class="button" [routerLink]="['/estacoes',state.season.id]">Abrir atelier da estação ↗</a><div class="route-links"><a *ngFor="let season of seasons" [routerLink]="['/',state.collection.id,season.id]" [class.current]="season.id === state.season.id" [attr.aria-current]="season.id === state.season.id ? 'page' : null">{{ season.name }}</a></div>
      </ng-container>
      <ng-template #missing><h1>Lookbook não encontrado</h1><a routerLink="/explorar" class="text-link">Voltar à exploração</a></ng-template>
    </section>
  `
})
export class SeasonPage {
  readonly seasons = SEASONS;
  readonly state$ = this.route.paramMap.pipe(map(params => {
    const collection = COLLECTIONS.find(item => item.id === params.get('collection'));
    const season = SEASONS.find(item => item.id === params.get('season'));
    return collection && season ? { collection, season, looks: gallery(collection.id, season.id) } : null;
  }));
  constructor(private readonly route: ActivatedRoute) {}
}

@Component({
  standalone: true, imports: [CommonModule, RouterModule, LookCardComponent],
  template: `
    <section class="wrap editorial-page">
      <ng-container *ngIf="state$ | async as state; else missing">
        <a class="text-link" [routerLink]="['/',state.look.collection.id,state.look.season.id]">← Lookbook {{ state.look.season.name }}</a>
        <div class="detail-layout" [attr.data-season]="state.look.season.id">
          <figure class="detail-photo"><img [src]="'assets/' + state.look.image" [alt]="state.look.title + ' da coleção ' + state.look.collection.short + ', ' + state.look.season.name"><figcaption>{{ state.look.title }} / {{ state.look.season.name }} — moodboard IModa · IA</figcaption></figure>
          <div><p class="eyebrow">{{ state.look.collection.name }} · {{ state.look.season.name }}</p><h1>{{ state.look.title }}</h1><p class="editorial-theme">{{ state.look.season.theme }}</p><p class="page-lead">{{ state.look.idea }}. Adapte a composição ao seu gosto, conforto e ao seu guarda-roupa.</p>
            <button type="button" class="action-button" [attr.aria-pressed]="favorites.has(state.look.id)" (click)="favorites.toggle(state.look.id)">{{ favorites.has(state.look.id) ? '♥ Remover dos favoritos' : '♡ Salvar nos favoritos' }}</button>
            <p class="detail-note">Moodboard gerado por IA; referência de cor e estilo, não representação exata da combinação. Sem oferta comercial.</p>
            <h2>Como explorar</h2><ul><li *ngFor="let prompt of state.look.season.prompts">{{ prompt }}</li></ul>
            <div class="route-links"><a *ngIf="state.previous" [routerLink]="['/look',state.previous.id]">← Look anterior</a><a *ngIf="state.next" [routerLink]="['/look',state.next.id]">Próximo look →</a></div>
          </div>
        </div>
        <h2 class="editorial-heading">Mais da mesma estação</h2><div class="editorial-grid"><app-look-card *ngFor="let look of state.related" [look]="look"></app-look-card></div>
      </ng-container>
      <ng-template #missing><h1>Look não encontrado</h1><p>A referência não está disponível.</p><a routerLink="/explorar" class="text-link">Ver todas as inspirações</a></ng-template>
    </section>
  `
})
export class LookPage {
  readonly state$ = this.route.paramMap.pipe(map(params => {
    const look = LOOKS.find(item => item.id === params.get('id'));
    if (!look) { return null; }
    const all = gallery(look.collection.id, look.season.id);
    const index = all.findIndex(item => item.id === look.id);
    return { look, previous: all[index-1], next: all[index+1], related: all.filter(item => item.id !== look.id).slice(0, 4) };
  }));
  constructor(private readonly route: ActivatedRoute, readonly favorites: FavoritesService) {}
}

@Component({
  standalone: true, imports: [CommonModule, RouterModule, LookCardComponent],
  template: `
    <section class="wrap editorial-page"><p class="eyebrow">Seu caderno pessoal</p><h1>Meus favoritos.</h1><p class="page-lead">As referências salvas ficam somente neste navegador. Volte a elas quando quiser montar novas combinações.</p>
      <ng-container *ngIf="looks$ | async as looks"><p class="result-count" role="status">{{ looks.length }} referências salvas</p><div class="editorial-grid" *ngIf="looks.length; else empty"><app-look-card *ngFor="let look of looks" [look]="look"></app-look-card></div></ng-container>
      <ng-template #empty><div class="empty-state"><h2>Seu caderno está em branco</h2><p>Explore o catálogo e salve um look que inspire você.</p><a routerLink="/explorar" class="button">Explorar inspirações</a></div></ng-template>
    </section>
  `
})
export class FavoritesPage {
  readonly looks$ = this.favorites.ids$.pipe(map(ids => LOOKS.filter(look => ids.includes(look.id))));
  constructor(private readonly favorites: FavoritesService) {}
}

@Component({
  standalone: true, imports: [CommonModule, RouterModule],
  template: `
    <section class="wrap editorial-page"><p class="eyebrow">Manual IModa</p><h1>Estilo, sem regras.</h1><p class="page-lead">Um guia editorial independente de inspiração visual, organizado pelas quatro estações e três coleções. O propósito é explorar combinações, não vender roupas.</p>
      <div class="editorial-panel"><h2>Como usar o guia</h2><ol><li>Explore uma coleção ou use os filtros para encontrar referências.</li><li>Abra um look para ver a imagem e as sugestões sazonais.</li><li>Salve suas escolhas no caderno de favoritos local.</li><li>Experimente versões com peças que você já possui.</li></ol></div>
      <h2 class="editorial-heading">Um ano inteiro de inspiração</h2><div class="guide-grid"><article *ngFor="let season of seasons" class="editorial-panel"><p class="eyebrow">{{ season.theme }}</p><h2>{{ season.name }}</h2><p>{{ season.guide }}</p><a class="text-link" routerLink="/explorar" [queryParams]="{estacao: season.id}">Explorar {{ season.name }}</a></article></div>
      <div class="editorial-panel"><h2>Sobre o projeto</h2><p>IModa é um projeto de portfólio. As 36 imagens conceituais foram geradas por IA para as novas edições e inspiram 116 ideias de combinação; não representam produtos ou modelos reais. Não há cadastro, rastreamento nem checkout. Seus favoritos ficam no armazenamento local do navegador.</p></div>
    </section>
  `
})
export class GuidePage { readonly seasons = SEASONS; }

