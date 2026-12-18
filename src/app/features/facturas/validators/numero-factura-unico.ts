import { AbstractControl, AsyncValidatorFn } from '@angular/forms';
import { inject } from '@angular/core';
import { map, catchError, of, timer, switchMap } from 'rxjs';
import { FacturaService } from '../servicios/factura';

export function numeroFacturaUnicoValidador(): AsyncValidatorFn {
  const servicioFactura = inject(FacturaService);

  return (control: AbstractControl) => {
    if (!control.value) return of(null);

    return timer(300).pipe(
      switchMap(() => servicioFactura.existeNumeroFactura(control.value)),
      map(existe => existe ? { numeroFacturaDuplicado: true } : null),
      catchError(() => of(null))
    );
  };
}
