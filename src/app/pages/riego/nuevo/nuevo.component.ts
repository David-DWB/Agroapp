import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RiegoService } from '../../../services/riego.service';
import { CultivoService } from '../../../services/cultivo.service';
import { Router } from '@angular/router';
import { Cultivo } from '../../../models/cultivo.model';

@Component({
  selector: 'app-riego-nuevo',
  standalone: true,  // 👈 necesario para no depender de un módulo
  imports: [CommonModule, ReactiveFormsModule], // 👈 imprescindible para usar [formGroup]
  templateUrl: './nuevo.component.html',
  styleUrls: ['./nuevo.component.css']  // 👈 aquí enlazamos el CSS
})
export class Nuevo implements OnInit {
  form: FormGroup;
  cultivos: Cultivo[] = [];

  constructor(
    private fb: FormBuilder,
    private rSvc: RiegoService,
    private cSvc: CultivoService,
    private router: Router
  ) {
    this.form = this.fb.group({
      cultivoId: [''],
      fechaProgramada: [''],
      duracionMinutos: [0],
      notas: ['']
    });
  }

  ngOnInit() {
    this.cultivos = this.cSvc.list();
  }

  submit() {
    this.rSvc.create(this.form.value);
    this.router.navigate(['/riego']);
  }
}
