import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // necesario para pipes como 'date'
import { RiegoService } from '../../services/riego.service';
import { CultivoService } from '../../services/cultivo.service';
import { Router } from '@angular/router';
import { Riego } from '../../models/riego.model';

@Component({
  selector: 'app-riego',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './riego.component.html',
  styleUrls: ['./riego.component.css'] // 👈 aquí enlazas tu CSS
})
export class RiegoComponent implements OnInit {
  riegos: Riego[] = [];

  constructor(
    private rSvc: RiegoService,
    private cSvc: CultivoService,
    private router: Router
  ) {}

  ngOnInit() {
    this.riegos = this.rSvc.list();
  }

  nuevo() {
    this.router.navigate(['/riego/nuevo']);
  }

  eliminar(id: string) {
    if (confirm('Eliminar riego?')) {
      this.rSvc.remove(id);
      this.riegos = this.rSvc.list();
    }
  }

  cultivoNombre(cultivoId: string) {
    const c = this.cSvc.getById(cultivoId);
    return c ? c.nombre : '—';
  }
}
