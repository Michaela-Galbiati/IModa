import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { gallery } from '../editorial/catalog';
import { LookCardComponent } from '../editorial/look-card.component';

@Component({
  selector: 'app-lookbook',
  standalone: true,
  imports: [CommonModule, RouterModule, LookCardComponent],
  template: `
    <section class="lookbook" [attr.data-season]="seasonId" [attr.aria-label]="season">
      <header class="lookbook-heading">
        <div><p class="eyebrow">Coleção sazonal</p><h2>{{ season }}</h2></div>
        <div class="lookbook-actions"><span>{{ images.length }} inspirações</span><a class="text-link" [routerLink]="['/',collection,seasonId]">Abrir lookbook →</a></div>
      </header>
      <div class="looks">
        <app-look-card *ngFor="let look of looks" [look]="look"></app-look-card>
      </div>
    </section>
  `
})
export class LookbookComponent {
  @Input() season = '';
  @Input() seasonId = '';
  @Input() collection = '';
  @Input() images: readonly string[] = [];
  get looks() { return gallery(this.collection, this.seasonId); }
}

