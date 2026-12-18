import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, linkedSignal, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDescriptionsModule } from 'ng-zorro-antd/descriptions';
import { NzSpaceModule } from 'ng-zorro-antd/space';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { finalize, map } from 'rxjs';
import { FacturaService } from '../../servicios/factura';
import { EstadoFactura, Factura } from '../../types/factura.type';
import { EstadoBadge } from '../../../../shared/componentes/estado-badge/estado-badge';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    DatePipe,
    CurrencyPipe,
    NzAlertModule,
    NzDescriptionsModule,
    NzTagModule,
    NzButtonModule,
    NzSpaceModule,
    EstadoBadge
],
  selector: 'app-factura-detalle',
  styleUrl: './factura-detalle.css',
  templateUrl: './factura-detalle.html',
})
export class FacturaDetalle {
  private readonly route = inject(ActivatedRoute);
  private readonly facturaService = inject(FacturaService);
  private readonly destroyRef = inject(DestroyRef);

  private readonly facturaResuelta = toSignal(
    this.route.data.pipe(map(data => data['factura'] as Factura | undefined))
  );

  readonly factura = linkedSignal(() => this.facturaResuelta());
  readonly actualizando = signal(false);
  readonly errorCambioEstado = signal<string | null>(null);

  cambiarEstado(estado: EstadoFactura): void {
    const actual = this.factura();
    if (!actual || this.actualizando() || actual.estado === estado) {
      return;
    }

    this.actualizando.set(true);
    this.errorCambioEstado.set(null);

    this.facturaService
      .actualizarEstado(actual.id, estado)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.actualizando.set(false))
      )
      .subscribe({
        next: actualizada => this.factura.set(actualizada),
        error: () => this.errorCambioEstado.set('No se pudo actualizar el estado de la factura.'),
      });
  }
}
