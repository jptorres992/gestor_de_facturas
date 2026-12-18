import { FormControl } from '@angular/forms';
import { fechaNoFuturaValidador } from './fechaNoFuturaValidator';

describe('fechaNoFuturaValidador', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 11, 17, 12, 0, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return null when value is empty or null', () => {
    expect(fechaNoFuturaValidador(new FormControl(''))).toBeNull();
    expect(fechaNoFuturaValidador(new FormControl<string | null>(null))).toBeNull();
  });

  it('should return null for a past date', () => {
    const control = new FormControl('2026-12-16');

    expect(fechaNoFuturaValidador(control)).toBeNull();
  });

  it('should return null for today', () => {
    const control = new FormControl('2026-12-17');

    expect(fechaNoFuturaValidador(control)).toBeNull();
  });

  it('should return { fechaFutura: true } for a future date', () => {
    const control = new FormControl('2026-12-18');

    expect(fechaNoFuturaValidador(control)).toEqual({ fechaFutura: true });
  });
});
