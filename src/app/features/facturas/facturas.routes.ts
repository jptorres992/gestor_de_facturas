import { Routes } from '@angular/router';
import { facturaDetalleResolver } from './resolvers/factura-detalle';
import { rolGuard } from './guards/rol';

export const FACTURAS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./paginas/facturas/facturas')
        .then(m => m.Facturas)
  },
  {
    path: 'nueva',
    canActivate: [rolGuard],
    loadComponent: () =>
      import('./paginas/factura-form/factura-form')
        .then(m => m.FacturaForm)
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./paginas/factura-detalle/factura-detalle')
        .then(m => m.FacturaDetalle),
    resolve: {
      factura: facturaDetalleResolver
    }
  }
];
