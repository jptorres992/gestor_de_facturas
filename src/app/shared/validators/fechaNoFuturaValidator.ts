import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function fechaNoFuturaValidador(control: AbstractControl<string | null>): ValidationErrors | null {
  const valor = control.value;
  if (!valor) return null;

  const fecha = new Date(`${valor}T00:00:00`);
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  return fecha > hoy ? { fechaFutura: true } : null;
}
