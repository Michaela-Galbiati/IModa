import { Component } from '@angular/core';
import { gallery } from '../editorial/catalog';

@Component({
  selector: 'app-primavera',
  templateUrl: './primavera.component.html',
  styleUrls: ['./primavera.component.css']
})
export class PrimaveraComponent {
  readonly images = gallery('infantil', 'primavera').map(look => look.image);
}
