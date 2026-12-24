import { Component } from '@angular/core';
import { gallery } from '../editorial/catalog';

@Component({
  selector: 'app-fprimavera',
  templateUrl: './fprimavera.component.html',
  styleUrls: ['./fprimavera.component.css']
})
export class FprimaveraComponent {
  readonly images = gallery('feminino', 'primavera').map(look => look.image);
}
