import { describe, expect, it } from 'vitest';
import { requiresSeniorVideo } from './seniorVideo';

describe('video obligatorio por edad', () => {
  const today = new Date(2026, 11, 11);

  it('no exige video a los 64 anos', () => {
    expect(requiresSeniorVideo('1961-12-12', today)).toBe(false);
  });

  it('lo exige desde el cumpleanos 65', () => {
    expect(requiresSeniorVideo('1961-12-11', today)).toBe(true);
    expect(requiresSeniorVideo('1960-01-01', today)).toBe(true);
  });

  it('ignora fechas vacias o incompletas', () => {
    expect(requiresSeniorVideo('', today)).toBe(false);
    expect(requiresSeniorVideo('1960-00-00', today)).toBe(false);
  });
});
