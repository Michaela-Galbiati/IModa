import { Component } from '@angular/core';
import { gallery } from '../editorial/catalog';

@Component({
  selector: 'app-foutono',
  templateUrl: './foutono.component.html',
  styleUrls: ['./foutono.component.css']
})
export class FoutonoComponent {
  readonly images = gallery('feminino', 'outono').map(look => look.image);
}
