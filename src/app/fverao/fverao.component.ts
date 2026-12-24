import { Component } from '@angular/core';
import { gallery } from '../editorial/catalog';

@Component({
  selector: 'app-fverao',
  templateUrl: './fverao.component.html',
  styleUrls: ['./fverao.component.css']
})
export class FveraoComponent {
  readonly images = gallery('feminino', 'verao').map(look => look.image);
}
