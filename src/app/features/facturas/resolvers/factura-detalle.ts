import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { Factura } from '../types/factura.type';
import { FacturaService } from '../servicios/factura';

export const facturaDetalleResolver: ResolveFn<Factura | RedirectCommand> = (route) => {
  const service = inject(FacturaService);
  const router = inject(Router);
  const id = Number(route.paramMap.get('id'));

  if (!Number.isInteger(id) || id <= 0) {
    return new RedirectCommand(router.parseUrl('/facturas'));
  }

  return service.obtenerPorId(id).pipe(
    map(factura => factura || new RedirectCommand(router.parseUrl('/facturas'))),
    catchError(() => of(new RedirectCommand(router.parseUrl('/facturas'))))
  );
};
