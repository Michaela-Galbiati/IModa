import { Component } from '@angular/core';
import { gallery } from '../editorial/catalog';

@Component({
  selector: 'app-verao',
  templateUrl: './verao.component.html',
  styleUrls: ['./verao.component.css']
})
export class VeraoComponent {
  readonly images = gallery('infantil', 'verao').map(look => look.image);
}
