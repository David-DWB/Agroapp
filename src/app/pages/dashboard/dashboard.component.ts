import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CultivoService } from '../../services/cultivo.service';
import { RiegoService } from '../../services/riego.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true, // 🔹 hacemos standalone
  imports: [CommonModule, RouterModule], // 🔹 para usar routerLink
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  cultivosCount = 0;
  riegosCount = 0;
  usuarioName = '';

  constructor(
    private cultivoSvc: CultivoService,
    private riegoSvc: RiegoService,
    private auth: AuthService
  ) {}

  ngOnInit() {
    this.cultivosCount = this.cultivoSvc.list().length;
    this.riegosCount = this.riegoSvc.list().length;
    const u = this.auth.currentUser();
    this.usuarioName = u ? u.nombre : '';
  }
}
