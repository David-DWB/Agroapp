import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CultivoService } from '../../../services/cultivo.service';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cultivo-nuevo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './nuevo.component.html',
  styleUrls: ['./nuevo.component.css']
})
export class NuevoComponent {
  form: FormGroup;

  constructor(private fb: FormBuilder, private svc: CultivoService, private router: Router) {
    this.form = this.fb.group({
      nombre: [''],
      tipo: [''],
      ubicacion: [''],
      area: [0],
      observaciones: ['']
    });
  }

  submit() {
    this.svc.create(this.form.value);
    this.router.navigate(['/cultivos']);
  }
}
