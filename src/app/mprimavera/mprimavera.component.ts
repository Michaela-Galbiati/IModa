import { Component } from '@angular/core';
import { gallery } from '../editorial/catalog';

@Component({
  selector: 'app-mprimavera',
  templateUrl: './mprimavera.component.html',
  styleUrls: ['./mprimavera.component.css']
})
export class MprimaveraComponent {
  readonly images = gallery('masculino', 'primavera').map(look => look.image);
}
