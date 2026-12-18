import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { delay, map, Observable, throwError } from 'rxjs';
import { EstadoFactura, Factura, FiltroFacturas, NuevaFactura } from '../types/factura.type';
import normalizar from '../../../shared/utils';

@Service()
export class FacturaService {
  private http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:3000/facturas';

  obtenerFacturas(filtro: FiltroFacturas): Observable<Factura[]> {

    // return throwError(
    //   () =>
    //     new HttpErrorResponse({
    //       status: 403,
    //       statusText: 'Internal Server Error',
    //       url: this.apiUrl,
    //       error: { message: 'Error interno del servidor' },
    //     })
    // );

    let params = new HttpParams();
    if (filtro.estado) {
      // se busca por parametro cuando es por 'estado' para aprovechar la funcionalidad '/facturas?estado=' de json-server
      params = params.set('estado', filtro.estado);
    }

    const textoFiltro = normalizar(filtro.busqueda);

    return this.http.get<Factura[]>(this.apiUrl, { params }).pipe(
      //delay(2000), // 2 segundos para simular conexion lenta
      map(facturas =>
        textoFiltro
          // se filtra aqui cuando es por 'proveedor' o 'numeroFactura' para poder normalizar el texto ya que json-server no normaliza el texto
          ? facturas.filter(
              f =>
                normalizar(f.proveedor).includes(textoFiltro) ||
                normalizar(f.numeroFactura).includes(textoFiltro)
            )
          : facturas
      )
    );
  }

  obtenerPorId(id: number): Observable<Factura> {
    return this.http.get<Factura>(`${this.apiUrl}/${id}`);
  }

  crear(factura: NuevaFactura): Observable<Factura> {
    return this.http.post<Factura>(this.apiUrl, { ...factura, estado: 'PENDIENTE' });
  }

  actualizarEstado(id: number, estado: EstadoFactura): Observable<Factura> {
    return this.http.patch<Factura>(`${this.apiUrl}/${id}`, { estado });
  }

  existeNumeroFactura(numeroFactura: string): Observable<boolean> {
    const numero = numeroFactura.trim();
    const params = new HttpParams().set('numeroFactura', numero);

    return this.http
      .get<Factura[]>(this.apiUrl, { params })
      .pipe(map(facturas => facturas.some(f => f.numeroFactura === numero)));
  }
}
