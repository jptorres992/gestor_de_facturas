import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { FacturaService } from '../../servicios/factura';
import { FacturaForm } from './factura-form';

describe('FacturaForm', () => {
  let component: FacturaForm;
  let fixture: ComponentFixture<FacturaForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacturaForm],
      providers: [
        {
          provide: FacturaService,
          useValue: {
            existeNumeroFactura: () => of(false),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(FacturaForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should define facturaForm with the expected controls', () => {
    expect(Object.keys(component.facturaForm.controls)).toEqual([
      'proveedor',
      'numeroFactura',
      'fecha',
      'moneda',
      'importe',
    ]);
    expect(component.facturaForm.valid).toBe(false);
  });

  it('should become valid when all required fields have valid values', () => {
    vi.useFakeTimers();

    component.facturaForm.setValue({
      proveedor: 'Proveedor SA',
      numeroFactura: 'F-2026-001',
      fecha: '2026-12-17',
      moneda: 'MXN',
      importe: 1500,
    });

    vi.advanceTimersByTime(300);
    vi.useRealTimers();

    expect(component.facturaForm.valid).toBe(true);
  });

  it('should validate numeroFactura against pattern F-AAAA-NNN', () => {
    vi.useFakeTimers();

    const control = component.facturaForm.controls.numeroFactura;

    for (const invalido of ['123', 'f-2024-001', 'F-24-001', 'F-2024-01', 'F-2024-0001']) {
      control.setValue(invalido);
      expect(control.hasError('pattern')).toBe(true);
    }

    control.setValue('F-2024-001');
    vi.advanceTimersByTime(300);
    vi.useRealTimers();

    expect(control.hasError('pattern')).toBe(false);
    expect(control.valid).toBe(true);
  });
});
