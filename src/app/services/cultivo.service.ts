import { Injectable } from '@angular/core';
import { LocalStorageService } from './local-storage.service';
import { Cultivo } from '../models/cultivo.model';

const KEY = 'agro_cultivos';

@Injectable({ providedIn: 'root' })
export class CultivoService {
  constructor(private ls: LocalStorageService) {}

  private genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2,8); }

  list(): Cultivo[] {
    return this.ls.get<Cultivo[]>(KEY) ?? [];
  }

  getById(id: string): Cultivo | undefined {
    return this.list().find(c => c.id === id);
  }

  create(data: Partial<Cultivo>): Cultivo {
    const all = this.list();
    const nuevo: Cultivo = {
      id: this.genId(),
      nombre: data.nombre ?? 'Sin nombre',
      tipo: data.tipo,
      ubicacion: data.ubicacion,
      area: data.area ?? 0,
      fechaCreacion: new Date().toISOString(),
      observaciones: data.observaciones
    };
    all.push(nuevo);
    this.ls.set(KEY, all);
    return nuevo;
  }

  update(id: string, changes: Partial<Cultivo>): Cultivo {
    const all = this.list();
    const idx = all.findIndex(c => c.id === id);
    if (idx === -1) throw new Error('Cultivo no encontrado');
    all[idx] = { ...all[idx], ...changes };
    this.ls.set(KEY, all);
    return all[idx];
  }

  remove(id: string): void {
    const all = this.list().filter(c => c.id !== id);
    this.ls.set(KEY, all);
  }
}
