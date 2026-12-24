import { Component } from '@angular/core';
import { gallery } from '../editorial/catalog';

@Component({
  selector: 'app-mverao',
  templateUrl: './mverao.component.html',
  styleUrls: ['./mverao.component.css']
})
export class MveraoComponent {
  readonly images = gallery('masculino', 'verao').map(look => look.image);
}
