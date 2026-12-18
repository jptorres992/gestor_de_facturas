export interface Factura {
  id: number
  proveedor: string
  numeroFactura: string
  fecha: string
  moneda: TipoMoneda
  importe: number
  estado: EstadoFactura
}

export type NuevaFactura = Omit<Factura, 'id' | 'estado'>;

export type EstadoFactura = "PENDIENTE" | "APROBADA" | "RECHAZADA";

export type TipoMoneda = "MXN" | "USD" | "COP";

export interface FiltroFacturas {
  busqueda: string;
  estado: string;
}
