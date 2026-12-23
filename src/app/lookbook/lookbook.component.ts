import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-lookbook',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="lookbook" [attr.aria-label]="season">
      <header class="lookbook-heading">
        <div><p class="eyebrow">Coleção sazonal</p><h2>{{ season }}</h2></div>
        <span>{{ images.length }} inspirações</span>
      </header>
      <div class="looks">
        <figure *ngFor="let image of images; index as index; trackBy: trackImage">
          <img [src]="'assets/' + image" [alt]="'Inspiração de moda ' + season + ', look ' + (index + 1)" loading="lazy" decoding="async">
          <figcaption>Look {{ index + 1 | number:'2.0' }}</figcaption>
        </figure>
      </div>
    </section>
  `
})
export class LookbookComponent {
  @Input() season = '';
  @Input() images: readonly string[] = [];
  trackImage(_index: number, image: string): string { return image; }
}
