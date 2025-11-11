export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  password: string; // en este ejemplo simple, en claro (NO para producción)
  createdAt: string;
}
