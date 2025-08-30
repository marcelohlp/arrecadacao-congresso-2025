import { Routes } from '@angular/router';
import { Auth } from './auth/auth';
import { AuthGuard } from './auth/auth-guard-service';
import { Relatorio } from './relatorio/relatorio';
import { Lancamentos } from './lancamentos/lancamentos';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    component: Auth,
    title: 'Congresso | Login',
  },
  {
    path: 'lancamentos',
    component: Lancamentos,
    title: 'Congresso | Lançamentos',
    canActivate: [AuthGuard],
  },
  {
    path: 'relatorio',
    component: Relatorio,
    title: 'Congresso | Relatório',
    canActivate: [AuthGuard],
  },
  {
    path: '**',
    redirectTo: 'auth',
    pathMatch: 'full',
  },
];
