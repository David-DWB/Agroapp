import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CultivoService } from '../../services/cultivo.service';
import { Cultivo } from '../../models/cultivo.model';

@Component({
  selector: 'app-cultivos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './cultivos.component.html',
  styleUrls: ['./cultivos.component.css']
})
export class CultivosComponent implements OnInit {
  cultivos: Cultivo[] = [];

  constructor(private svc: CultivoService, private router: Router) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.cultivos = this.svc.list();
  }

  nuevo() {
    this.router.navigate(['/cultivos/nuevo']);
  }

  editar(id: string) {
    this.router.navigate(['/cultivos/editar', id]);
  }

  eliminar(id: string) {
    if (confirm('¿Eliminar cultivo?')) {
      this.svc.remove(id);
      this.load();
    }
  }
}
