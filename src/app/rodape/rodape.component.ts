import { Component } from '@angular/core';

@Component({
  selector: 'app-rodape',
  templateUrl: './rodape.component.html',
  styleUrls: ['./rodape.component.css']
})
export class RodapeComponent {
  readonly seasons = [
    { id: 'verao', name: 'Verão', icon: 'sol.png', tip: 'Aproveite tecidos leves, cores vívidas e peças despojadas.', open: false },
    { id: 'outono', name: 'Outono', icon: 'outono.png', tip: 'Combine tecidos trabalhados e cores intensas, unindo elegância e simplicidade.', open: false },
    { id: 'inverno', name: 'Inverno', icon: 'inverno.png', tip: 'Mantenha-se aquecido com tecidos mais encorpados e sobreposições.', open: false },
    { id: 'primavera', name: 'Primavera', icon: 'primavera.png', tip: 'Misture tecidos leves, estampas florais e cores que expressem sua personalidade.', open: false }
  ];
  toggleSeason(index: number): void { this.seasons[index].open = !this.seasons[index].open; }
}

