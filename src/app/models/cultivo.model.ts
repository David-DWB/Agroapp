export interface Cultivo {
  id: string;
  nombre: string;
  tipo?: string;
  ubicacion?: string;
  area?: number; // en m2
  fechaCreacion: string;
  observaciones?: string;
}
