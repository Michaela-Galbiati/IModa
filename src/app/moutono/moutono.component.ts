import { Component } from '@angular/core';
import { gallery } from '../editorial/catalog';

@Component({
  selector: 'app-moutono',
  templateUrl: './moutono.component.html',
  styleUrls: ['./moutono.component.css']
})
export class MoutonoComponent {
  readonly images = gallery('masculino', 'outono').map(look => look.image);
}
