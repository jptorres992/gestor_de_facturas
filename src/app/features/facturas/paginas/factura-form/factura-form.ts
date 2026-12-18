import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NuevaFactura, TipoMoneda, EstadoFactura } from '../../types/factura.type';
import { numeroFacturaUnicoValidador } from '../../validators/numero-factura-unico';
import { fechaNoFuturaValidador } from '../../../../shared/validators/fechaNoFuturaValidator';
import { Router } from '@angular/router';
import { FacturaService } from '../../servicios/factura';
import { NzMessageService } from 'ng-zorro-antd/message';
import { finalize } from 'rxjs';

type FacturaFormControls = {
  [K in keyof Omit<NuevaFactura, 'estado'>]: FormControl<NuevaFactura[K]>;
};

const PATRON_NUMERO_FACTURA = /^F-\d{4}-\d{3}$/;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, NzFormModule, NzInputModule, NzSelectModule, NzButtonModule],
  selector: 'app-factura-form',
  styleUrl: './factura-form.css',
  templateUrl: './factura-form.html',
})
export class FacturaForm {

  private readonly facturaService = inject(FacturaService);
  private readonly router = inject(Router);
  private readonly mensaje = inject(NzMessageService);
  private readonly cdr = inject(ChangeDetectorRef);

  facturaForm = new FormGroup<FacturaFormControls>({
    proveedor: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    numeroFactura: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(PATRON_NUMERO_FACTURA)],
      asyncValidators: [numeroFacturaUnicoValidador()],
    }),
    fecha: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, fechaNoFuturaValidador],
    }),
    moneda: new FormControl<TipoMoneda>('MXN', {
      nonNullable: true,
      validators: [Validators.required],
    }),
    importe: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0.01)],
    }),
  });

  guardando = signal(false);
  errorGuardado = signal<string | null>(null);

  constructor() {
    this.facturaForm.statusChanges
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.cdr.markForCheck());
  }

  guardarFactura() {
    if (this.guardando()) return;

    if (this.facturaForm.invalid) {
      this.facturaForm.markAllAsTouched();
      return;
    }

    this.errorGuardado.set(null);
    this.guardando.set(true);

    const nuevaFactura: NuevaFactura = {
      ...this.facturaForm.getRawValue(),
    };

    this.facturaService
      .crear(nuevaFactura)
      .pipe(finalize(() => this.guardando.set(false)))
      .subscribe({
        next: () => {
          this.mensaje.success('Factura guardada correctamente');
          this.router.navigateByUrl('/facturas');
        },
        error: () => {
          this.errorGuardado.set('No se pudo guardar la factura. Intenta de nuevo.');
        },
      });

  }
}
