export interface Riego {
  id: string;
  cultivoId: string;
  fechaProgramada: string; // ISO
  duracionMinutos?: number;
  notas?: string;
  creadoEn: string;
}
