import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CultivoService } from '../../../services/cultivo.service';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cultivo-editar',
  standalone: true,                  
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './editar.component.html',
  styleUrls: ['./editar.component.css'] // 👈 aquí enlazas tu CSS
})
export class EditarComponent implements OnInit {
  form: FormGroup;
  id = '';

  constructor(
    private route: ActivatedRoute,
    private svc: CultivoService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.form = this.fb.group({
      nombre: [''],
      tipo: [''],
      ubicacion: [''],
      area: [0],
      observaciones: ['']
    });
  }

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    const c = this.svc.getById(this.id);
    if (!c) {
      alert('Cultivo no encontrado');
      this.router.navigate(['/cultivos']);
      return;
    }
    this.form.patchValue(c);
  }

  submit() {
    this.svc.update(this.id, this.form.value);
    this.router.navigate(['/cultivos']);
  }
}
