import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { EstadoFactura } from '../../../features/facturas/types/factura.type';

const COLORES_ESTADO: Record<EstadoFactura, string> = {
  PENDIENTE: 'gold',
  APROBADA: 'green',
  RECHAZADA: 'red',
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-estado-badge',
  imports: [NzTagModule],
  template: `<nz-tag [nzColor]="color">{{ estado }}</nz-tag>`,
})
export class EstadoBadge {
  @Input({ required: true }) estado!: EstadoFactura;

  get color(): string {
    return COLORES_ESTADO[this.estado];
  }
}
