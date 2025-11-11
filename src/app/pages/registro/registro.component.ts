import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro',
  standalone: true, // 👈 lo hace independiente
  imports: [CommonModule, ReactiveFormsModule], // 👈 imprescindible para formGroup
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.css']
})
export class RegistroComponent {
  form: FormGroup;
  error = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      nombre: [''],
      email: [''],
      password: ['']
    });
  }

  submit() {
    this.error = '';
    try {
      this.auth.register(this.form.value);
      this.router.navigate(['/dashboard']);
    } catch (e: any) {
      this.error = e.message || 'Error al registrar';
    }
  }
}
