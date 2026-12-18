import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Factura } from '../types/factura.type';
import { FacturaService } from './factura';

describe('FacturaService', () => {
  let service: FacturaService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(FacturaService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch facturas with estado query param and filter by normalized busqueda', () => {
    const mockFacturas: Factura[] = [
      {
        id: 1,
        proveedor: 'Distribuidora del Norte',
        numeroFactura: 'F-2024-001',
        fecha: '2024-05-10',
        moneda: 'MXN',
        importe: 15800.5,
        estado: 'PENDIENTE',
      },
      {
        id: 2,
        proveedor: 'Global Packaging Inc',
        numeroFactura: 'F-2024-002',
        fecha: '2024-05-12',
        moneda: 'USD',
        importe: 3120.75,
        estado: 'PENDIENTE',
      },
    ];

    let resultado: Factura[] | undefined;
    service.obtenerFacturas({ busqueda: 'nórte', estado: 'PENDIENTE' }).subscribe(facturas => {
      resultado = facturas;
    });

    const req = httpTesting.expectOne(
      r => r.url === 'http://localhost:3000/facturas' && r.params.get('estado') === 'PENDIENTE'
    );
    expect(req.request.method).toBe('GET');

    req.flush(mockFacturas);

    expect(resultado).toEqual([mockFacturas[0]]);
  });
});
