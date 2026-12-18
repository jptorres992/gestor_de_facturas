import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'facturas', pathMatch: 'full' },
  {
    path: 'facturas',
    loadChildren: () =>
      import('./features/facturas/facturas.routes')
        .then(m => m.FACTURAS_ROUTES)
  }
];

