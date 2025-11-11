import { Injectable } from '@angular/core';
import { LocalStorageService } from './local-storage.service';
import { Riego } from '../models/riego.model';

const KEY = 'agro_riegos';

@Injectable({ providedIn: 'root' })
export class RiegoService {
  constructor(private ls: LocalStorageService) {}

  private genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2,8); }

  list(): Riego[] {
    return this.ls.get<Riego[]>(KEY) ?? [];
  }

  getById(id: string): Riego | undefined {
    return this.list().find(r => r.id === id);
  }

  create(data: Partial<Riego>): Riego {
    const all = this.list();
    const nuevo: Riego = {
      id: this.genId(),
      cultivoId: data.cultivoId ?? '',
      fechaProgramada: data.fechaProgramada ?? new Date().toISOString(),
      duracionMinutos: data.duracionMinutos ?? 0,
      notas: data.notas,
      creadoEn: new Date().toISOString()
    };
    all.push(nuevo);
    this.ls.set(KEY, all);
    return nuevo;
  }

  remove(id: string): void {
    const all = this.list().filter(r => r.id !== id);
    this.ls.set(KEY, all);
  }
}
