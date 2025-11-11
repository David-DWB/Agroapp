import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // necesario para *ngIf, ngFor si los usaras

@Component({
  selector: 'app-contacto',
  standalone: true, // hace que no dependa de NgModule
  imports: [CommonModule],
  templateUrl: './contacto.component.html',
  styleUrls: ['./contacto.component.css']
})
export class ContactoComponent {
  enviar(form: any) {
    alert('Mensaje enviado (simulado).');
  }
}
