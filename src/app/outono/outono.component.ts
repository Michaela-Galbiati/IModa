import { Component } from '@angular/core';
import { gallery } from '../editorial/catalog';

@Component({
  selector: 'app-outono',
  templateUrl: './outono.component.html',
  styleUrls: ['./outono.component.css']
})
export class OutonoComponent {
  readonly images = gallery('infantil', 'outono').map(look => look.image);
}
