import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { Router } from '@angular/router';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';

describe('IModa navigation', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [AppModule] }).compileComponents();
  });

  it('renders four seasonal editions and all three collection links', fakeAsync(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    router.navigateByUrl('/');
    tick();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('h1').textContent).toContain('quatro estações');
    expect(fixture.nativeElement.querySelectorAll('.season-cover').length).toBe(4);
    expect(fixture.nativeElement.querySelectorAll('.collection-card').length).toBe(3);
  }));

  it('navigates among all collections and returns home on unknown routes', fakeAsync(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const router = TestBed.inject(Router);
    fixture.detectChanges();
    for (const [path, title] of [['/feminino', 'Moda feminina'], ['/masculino', 'Moda masculina'], ['/infantil', 'Moda infantil']]) {
      router.navigateByUrl(path);
      tick();
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('h1').textContent).toContain(title);
      expect(fixture.nativeElement.querySelectorAll('.lookbook').length).toBe(4);
      expect(fixture.nativeElement.querySelector('nav a.active').getAttribute('aria-current')).toBe('page');
    }
    router.navigateByUrl('/desconhecida');
    tick();
    fixture.detectChanges();
    expect(router.url).toBe('/');
  }));
});
