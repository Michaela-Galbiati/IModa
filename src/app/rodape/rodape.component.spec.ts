import { RouterTestingModule } from '@angular/router/testing';
import { TestBed } from '@angular/core/testing';
import { RodapeComponent } from './rodape.component';

describe('Seasonal guide', () => {
  it('opens and closes independent tips with accessible state', async () => {
    await TestBed.configureTestingModule({ imports: [RouterTestingModule], declarations: [RodapeComponent] }).compileComponents();
    const fixture = TestBed.createComponent(RodapeComponent);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    const buttons = el.querySelectorAll('button');
    const tip = el.querySelector<HTMLElement>('#tip-0')!;
    expect(buttons.length).toBe(4);
    expect(tip.hidden).toBeTrue();
    buttons[0].click();
    buttons[1].click();
    fixture.detectChanges();
    expect(buttons[0].getAttribute('aria-expanded')).toBe('true');
    expect(tip.hidden).toBeFalse();
    buttons[0].click();
    fixture.detectChanges();
    expect(tip.hidden).toBeTrue();
    expect(buttons[1].getAttribute('aria-expanded')).toBe('true');
  });
});
