import { Vehiculo } from './vehiculo';

describe('Vehiculo', () => {
  it('should create an instance', () => {
    const vehiculo = new Vehiculo(1, 'Renault', 'Kangoo', 'VU Express', 2017, 93272, 'Blanco', 'https://example.com/img.jpg');
    expect(vehiculo).toBeTruthy();
    expect(vehiculo.id).toBe(1);
    expect(vehiculo.marca).toBe('Renault');
  });
});
