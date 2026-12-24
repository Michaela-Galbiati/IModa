import { Component } from '@angular/core';
import { gallery } from '../editorial/catalog';

@Component({
  selector: 'app-minverno',
  templateUrl: './minverno.component.html',
  styleUrls: ['./minverno.component.css']
})
export class MinvernoComponent {
  readonly images = gallery('masculino', 'inverno').map(look => look.image);
}
