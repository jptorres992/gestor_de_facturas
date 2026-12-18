import { TestBed } from '@angular/core/testing';
import { FormControl, ValidationErrors } from '@angular/forms';
import { Observable, of, throwError } from 'rxjs';
import { FacturaService } from '../servicios/factura';
import { numeroFacturaUnicoValidador } from './numero-factura-unico';

describe('numeroFacturaUnicoValidador', () => {
  let existeNumeroFacturaSpy: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.useFakeTimers();
    existeNumeroFacturaSpy = vi.fn();

    TestBed.configureTestingModule({
      providers: [
        {
          provide: FacturaService,
          useValue: {
            existeNumeroFactura: existeNumeroFacturaSpy,
          },
        },
      ],
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return null without calling service when control value is empty', () => {
    const validador = TestBed.runInInjectionContext(() => numeroFacturaUnicoValidador());
    let resultado: ValidationErrors | null | undefined;

    (validador(new FormControl('')) as Observable<ValidationErrors | null>).subscribe(res => {
      resultado = res;
    });

    expect(resultado).toBeNull();
    expect(existeNumeroFacturaSpy).not.toHaveBeenCalled();
  });

  it('should return { numeroFacturaDuplicado: true } when invoice number already exists', () => {
    existeNumeroFacturaSpy.mockReturnValue(of(true));
    const validador = TestBed.runInInjectionContext(() => numeroFacturaUnicoValidador());
    let resultado: ValidationErrors | null | undefined;

    (validador(new FormControl('F-2024-001')) as Observable<ValidationErrors | null>).subscribe(
      res => {
        resultado = res;
      }
    );

    vi.advanceTimersByTime(300);

    expect(existeNumeroFacturaSpy).toHaveBeenCalledWith('F-2024-001');
    expect(resultado).toEqual({ numeroFacturaDuplicado: true });
  });

  it('should return null when invoice number does not exist', () => {
    existeNumeroFacturaSpy.mockReturnValue(of(false));
    const validador = TestBed.runInInjectionContext(() => numeroFacturaUnicoValidador());
    let resultado: ValidationErrors | null | undefined;

    (validador(new FormControl('F-2026-999')) as Observable<ValidationErrors | null>).subscribe(
      res => {
        resultado = res;
      }
    );

    vi.advanceTimersByTime(300);

    expect(existeNumeroFacturaSpy).toHaveBeenCalledWith('F-2026-999');
    expect(resultado).toBeNull();
  });

  it('should return null when service throws an error', () => {
    existeNumeroFacturaSpy.mockReturnValue(throwError(() => new Error('Network error')));
    const validador = TestBed.runInInjectionContext(() => numeroFacturaUnicoValidador());
    let resultado: ValidationErrors | null | undefined;

    (validador(new FormControl('F-2024-001')) as Observable<ValidationErrors | null>).subscribe(
      res => {
        resultado = res;
      }
    );

    vi.advanceTimersByTime(300);

    expect(resultado).toBeNull();
  });
});
