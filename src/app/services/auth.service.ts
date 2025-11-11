import { Injectable } from '@angular/core';
import { LocalStorageService } from './local-storage.service';
import { Usuario } from '../models/usuario.model';

const KEY_USERS = 'agro_usuarios';
const KEY_AUTH = 'agro_auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private ls: LocalStorageService) {}

  private genId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2,8);
  }

  register(payload: { nombre: string; email: string; password: string; }): Usuario {
    const users = this.ls.get<Usuario[]>(KEY_USERS) ?? [];
    const exists = users.find(u => u.email === payload.email);
    if (exists) throw new Error('El email ya está registrado');
    const user: Usuario = {
      id: this.genId(),
      nombre: payload.nombre,
      email: payload.email,
      password: payload.password,
      createdAt: new Date().toISOString()
    };
    users.push(user);
    this.ls.set(KEY_USERS, users);
    // auto login
    this.ls.set(KEY_AUTH, user);
    return user;
  }

  login(email: string, password: string): Usuario {
    const users = this.ls.get<Usuario[]>(KEY_USERS) ?? [];
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) throw new Error('Credenciales inválidas');
    this.ls.set(KEY_AUTH, user);
    return user;
  }

  logout(): void {
    this.ls.remove(KEY_AUTH);
  }

  currentUser(): Usuario | null {
    return this.ls.get<Usuario>(KEY_AUTH);
  }

  isAuthenticated(): boolean {
    return !!this.currentUser();
  }
}
