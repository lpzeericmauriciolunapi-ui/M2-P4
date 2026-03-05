import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-cajatexto',
  templateUrl: './cajatexto.html',
  styleUrls: ['./cajatexto.css']
})
export class CajatextoComponent {
  @Input() tipo: string = 'text';
  @Input() placeholder: string = '';
  @Input() icono: string = '';
}