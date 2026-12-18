import { registerLocaleData } from '@angular/common';
import localeEsMx from '@angular/common/locales/es-MX';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { FacturaService } from '../../servicios/factura';
import { Factura, FiltroFacturas } from '../../types/factura.type';
import { Facturas } from './facturas';

registerLocaleData(localeEsMx);

const MOCK_FACTURAS: Factura[] = [
  {
    id: 1,
    proveedor: 'Proveedor Pendiente',
    numeroFactura: 'F-2024-001',
    fecha: '2024-05-10',
    moneda: 'MXN',
    importe: 1500,
    estado: 'PENDIENTE',
  },
  {
    id: 2,
    proveedor: 'Proveedor Aprobada',
    numeroFactura: 'F-2024-002',
    fecha: '2024-05-12',
    moneda: 'USD',
    importe: 2500,
    estado: 'APROBADA',
  },
];

describe('Facturas', () => {
  let component: Facturas;
  let fixture: ComponentFixture<Facturas>;
  let obtenerFacturasSpy: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    vi.useFakeTimers();

    obtenerFacturasSpy = vi.fn((filtro: FiltroFacturas) =>
      of(
        filtro.estado
          ? MOCK_FACTURAS.filter(f => f.estado === filtro.estado)
          : MOCK_FACTURAS
      )
    );

    await TestBed.configureTestingModule({
      imports: [Facturas],
      providers: [
        provideRouter([]),
        {
          provide: FacturaService,
          useValue: {
            obtenerFacturas: obtenerFacturasSpy,
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Facturas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filter facturas when estado control changes', () => {
    vi.advanceTimersByTime(300);
    fixture.detectChanges();

    expect(obtenerFacturasSpy).toHaveBeenCalledWith({ busqueda: '', estado: '' });
    expect(fixture.nativeElement.textContent).toContain('Proveedor Pendiente');
    expect(fixture.nativeElement.textContent).toContain('Proveedor Aprobada');

    component.estado.setValue('APROBADA');
    fixture.detectChanges();

    expect(obtenerFacturasSpy).toHaveBeenCalledWith({ busqueda: '', estado: 'APROBADA' });
    expect(fixture.nativeElement.textContent).toContain('Proveedor Aprobada');
    expect(fixture.nativeElement.textContent).not.toContain('Proveedor Pendiente');
  });
});
