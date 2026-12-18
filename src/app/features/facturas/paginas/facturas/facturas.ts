import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NzTableModule } from 'ng-zorro-antd/table';
import { FacturaService } from '../../servicios/factura';
import { catchError, combineLatest, debounceTime, distinctUntilChanged, map, of, startWith, switchMap } from 'rxjs';
import { AsyncPipe, CurrencyPipe, DatePipe } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { Factura } from '../../types/factura.type';
import { HttpErrorResponse } from '@angular/common/http';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { RouterLink } from '@angular/router';
import { EstadoBadge } from '../../../../shared/componentes/estado-badge/estado-badge';

type EstadoFacturas =
  | { tipo: 'ok'; facturas: Factura[] }
  | { tipo: 'error'; mensaje: string };

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AsyncPipe,
    RouterLink,
    DatePipe,
    CurrencyPipe,
    ReactiveFormsModule,
    NzAlertModule,
    NzInputModule,
    NzSelectModule,
    NzTableModule, NzIconModule, EstadoBadge],
  selector: 'app-facturas',
  styleUrl: './facturas.css',
  templateUrl: './facturas.html',
})
export class Facturas {
  private facturaService = inject(FacturaService);
  busqueda = new FormControl('', { nonNullable: true }); // barra de busqueda por proveedor o numero de factura
  estado = new FormControl('', { nonNullable: true }); // filtro (dropdown) por estado de factura

  facturas$ = combineLatest([
    this.busqueda.valueChanges.pipe(
      startWith(this.busqueda.value),
      debounceTime(300),
      distinctUntilChanged()
    ),
    this.estado.valueChanges.pipe(
      startWith(this.estado.value),
      distinctUntilChanged()
    ),
  ]).pipe(
    switchMap(([busqueda, estado]) =>
      this.facturaService.obtenerFacturas({ busqueda, estado }).pipe(
        map((facturas): EstadoFacturas => ({ tipo: 'ok', facturas })),
        catchError((error: unknown) =>
          of<EstadoFacturas>({ tipo: 'error', mensaje: this.obtenerMensaje(error) })
        )
      )
    )
  );

  private obtenerMensaje(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) {
        return 'No se pudo conectar con el servidor.';
      }
      if (error.status === 403) {
        return 'No cuenta con acceso para ver las facturas.';
      }
      if (error.status >= 500) {
        return 'El servidor tuvo un problema. Intenta de nuevo más tarde.';
      }
    }

    return 'Ocurrió un error inesperado al cargar las facturas.';
  }
}
