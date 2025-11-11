import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio.component';
import { LoginComponent } from './pages/login/login.component';
import { RegistroComponent } from './pages/registro/registro.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { CultivosComponent } from './pages/cultivos/cultivos.component';
import { NuevoComponent } from './pages/cultivos/nuevo/nuevo.component';
import { EditarComponent } from './pages/cultivos/editar/editar.component';
import { RiegoComponent } from './pages/riego/riego.component';
import { Nuevo as RiegoNuevo } from './pages/riego/nuevo/nuevo.component';
import { ContactoComponent } from './pages/contacto/contacto.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'inicio', component: InicioComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'cultivos', component: CultivosComponent, canActivate: [AuthGuard] },
  { path: 'cultivos/nuevo', component: NuevoComponent, canActivate: [AuthGuard] },
  { path: 'cultivos/editar/:id', component: EditarComponent, canActivate: [AuthGuard] },
  { path: 'riego', component: RiegoComponent, canActivate: [AuthGuard] },
  { path: 'riego/nuevo', component: RiegoNuevo, canActivate: [AuthGuard] },
  { path: 'contacto', component: ContactoComponent }
];
