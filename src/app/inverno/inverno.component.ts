import { Component } from '@angular/core';
import { gallery } from '../editorial/catalog';

@Component({
  selector: 'app-inverno',
  templateUrl: './inverno.component.html',
  styleUrls: ['./inverno.component.css']
})
export class InvernoComponent {
  readonly images = gallery('infantil', 'inverno').map(look => look.image);
}


