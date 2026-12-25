import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { AppComponent } from '../app.component';
import { AppModule } from '../app.module';
import { LOOKS, COLLECTIONS, SEASONS, gallery, findLooks } from './catalog';
import { FavoritesService, FAVORITES_KEY } from './favorites.service';

describe('Editorial catalog', () => {
  it('preserves 116 unique references across all 12 populated season galleries', () => {
    expect(LOOKS.length).toBe(116);
    expect(new Set(LOOKS.map(look => look.id)).size).toBe(116);
    for (const collection of COLLECTIONS) {
      for (const season of SEASONS) {
        expect(gallery(collection.id, season.id).length).toBeGreaterThanOrEqual(9);
      }
    }
  });
  it('uses independent campaign images for all 116 looks and preserves unique combinations', () => {
    expect(new Set(LOOKS.map(look => look.image)).size).toBe(116);
    for (const collection of COLLECTIONS) for (const season of SEASONS) {
      const items = gallery(collection.id,season.id);
      expect(new Set(items.map(look => look.idea)).size).toBe(items.length);
    }
  });
  it('searches by theme, accents and combined filters', () => {
    expect(findLooks('verao', 'feminino').length).toBe(10);
    expect(findLooks('texturas', 'masculino', 'outono').length).toBe(9);
    expect(findLooks('look 01', '', 'inverno').length).toBe(3);
    expect(findLooks('impossível').length).toBe(0);
  });
});

describe('Editorial routes, filters and local notebook', () => {
  beforeEach(async () => {
    localStorage.removeItem(FAVORITES_KEY);
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
  });
  afterEach(() => localStorage.removeItem(FAVORITES_KEY));

  it('opens seasonal lookbook, per-look direct link, related references and next/previous', fakeAsync(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    router.navigateByUrl('/feminino/primavera'); tick(); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Primavera');
    expect(fixture.nativeElement.querySelectorAll('.editorial-card').length).toBe(10);
    router.navigateByUrl('/look/feminino-primavera-5'); tick(); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toBe('Look 05');
    expect(fixture.nativeElement.querySelector('.detail-layout img').getAttribute('src')).toBe('assets/campaigns/primavera-feminino-5.webp');
    expect(fixture.nativeElement.querySelectorAll('.detail-layout .route-links a').length).toBe(2);
    fixture.nativeElement.querySelectorAll('.detail-layout .route-links a')[1].click(); tick(); fixture.detectChanges();
    expect(router.url).toBe('/look/feminino-primavera-6');
    expect(fixture.nativeElement.querySelector('h1').textContent).toBe('Look 06');
  }));

  it('opens an edition and changes the atelier occasion', fakeAsync(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    router.navigateByUrl('/estacoes/inverno'); tick(); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('Silêncio urbano');
    const before = fixture.nativeElement.querySelector('.studio-result h3').textContent;
    fixture.nativeElement.querySelectorAll('.studio-options button')[2].click(); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.studio-result h3').textContent).not.toBe(before);
    expect(fixture.nativeElement.querySelectorAll('.seasonal-collections a').length).toBe(3);
  }));
  it('restores linked filters, responds to form submit and handles empty results', fakeAsync(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    router.navigateByUrl('/explorar?q=verao&colecao=feminino'); tick(); fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.editorial-card').length).toBe(10);
    const input = fixture.nativeElement.querySelector('#query') as HTMLInputElement;
    expect(input.value).toBe('verao');
    expect((fixture.nativeElement.querySelector('#collection') as HTMLSelectElement).value).toBe('feminino');
    input.value = 'inexistente';
    fixture.nativeElement.querySelector('form').dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    tick(); fixture.detectChanges();
    expect(router.url).toContain('q=inexistente');
    expect(fixture.nativeElement.querySelector('.empty-state').textContent).toContain('Nenhuma inspiração');
  }));

  it('shares a favorite across gallery, detail, saved page and persists on service restart', fakeAsync(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    router.navigateByUrl('/infantil/primavera'); tick(); fixture.detectChanges();
    const button = fixture.nativeElement.querySelector('.favorite-button') as HTMLButtonElement;
    expect(button.getAttribute('aria-pressed')).toBe('false');
    button.click(); fixture.detectChanges();
    expect(button.getAttribute('aria-pressed')).toBe('true');
    router.navigateByUrl('/look/infantil-primavera-1'); tick(); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.detail-layout button').getAttribute('aria-pressed')).toBe('true');
    expect(new FavoritesService().ids).toEqual(['infantil-primavera-1']);
    router.navigateByUrl('/favoritos'); tick(); fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.editorial-card').length).toBe(1);
    fixture.nativeElement.querySelector('.favorite-button').click(); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.empty-state')).toBeTruthy();
    expect(TestBed.inject(FavoritesService).ids).toEqual([]);
  }));

  it('recovers from invalid look and season without inventing a reference', fakeAsync(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    router.navigateByUrl('/look/invalid'); tick(); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toBe('Look não encontrado');
    router.navigateByUrl('/feminino/invalid'); tick(); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toBe('Lookbook não encontrado');
    router.navigateByUrl('/guia'); tick(); fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.guide-grid article').length).toBe(4);
  }));

  it('ignores corrupted storage and unexpected saved IDs', () => {
    localStorage.setItem(FAVORITES_KEY, '{invalid');
    expect(new FavoritesService().ids).toEqual([]);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(['bad', 'infantil-primavera-1', 'infantil-primavera-1']));
    expect(new FavoritesService().ids).toEqual(['infantil-primavera-1']);
  });
});

