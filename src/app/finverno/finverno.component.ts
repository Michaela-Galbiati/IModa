import { Component } from '@angular/core';
import { gallery } from '../editorial/catalog';

@Component({
  selector: 'app-finverno',
  templateUrl: './finverno.component.html',
  styleUrls: ['./finverno.component.css']
})
export class FinvernoComponent {
  readonly images = gallery('feminino', 'inverno').map(look => look.image);
}
