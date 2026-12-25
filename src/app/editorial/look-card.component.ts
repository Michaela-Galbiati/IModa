import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Look } from './catalog';
import { FavoritesService } from './favorites.service';

@Component({
  selector: 'app-look-card', standalone: true, imports: [CommonModule, RouterModule],
  template: `
    <figure class="editorial-card" *ngIf="look" [attr.data-season]="look.season.id">
      <a [routerLink]="['/look', look.id]" [attr.aria-label]="look.title + ' — ' + look.collection.short + ', ' + look.season.name">
        <img [src]="'assets/' + look.image" alt="" loading="lazy" decoding="async">
        <span class="look-label"><strong>{{ look.title }}</strong><small>{{ look.collection.short }} · {{ look.season.name }}</small><span class="look-idea">{{ look.idea }}</span></span>
      </a>
      <button type="button" class="favorite-button" [attr.aria-pressed]="favorites.has(look.id)" [attr.aria-label]="(favorites.has(look.id) ? 'Remover dos favoritos: ' : 'Salvar nos favoritos: ') + look.title + ', ' + look.collection.short + ', ' + look.season.name" (click)="favorites.toggle(look.id)">{{ favorites.has(look.id) ? '♥ Salvo' : '♡ Salvar' }}</button>
    </figure>
  `
})
export class LookCardComponent {
  @Input() look?: Look;
  constructor(readonly favorites: FavoritesService) {}
}

