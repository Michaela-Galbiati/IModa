import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { LOOKS } from './catalog';

export const FAVORITES_KEY = 'imoda-favorites-v1';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private readonly known = new Set(LOOKS.map(look => look.id));
  private readonly state = new BehaviorSubject<readonly string[]>(this.restore());
  readonly ids$ = this.state.asObservable();
  get ids(): readonly string[] { return this.state.value; }
  has(id: string): boolean { return this.ids.includes(id); }
  toggle(id: string): void {
    if (!this.known.has(id)) { return; }
    const next = this.has(id) ? this.ids.filter(value => value !== id) : [...this.ids, id];
    this.state.next(next);
    try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(next)); } catch { /* still works in memory */ }
  }
  private restore(): readonly string[] {
    try {
      const value: unknown = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
      return Array.isArray(value) ? [...new Set(value.filter((id): id is string => typeof id === 'string' && this.known.has(id)))] : [];
    } catch { return []; }
  }
}
