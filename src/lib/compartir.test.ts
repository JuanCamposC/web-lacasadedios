import { describe, it, expect } from 'vitest';
import { textoParaCompartir } from './compartir';

const URL_N = 'https://lacasadedios.cl/noticias/reunion-unica-de-navidad-san-miguel-2026';

describe('textoParaCompartir', () => {
  /** El caso reportado: «Título — enlace» más el enlace aparte = dos enlaces. */
  it('quita el enlace y el guion que quedaba colgando', () => {
    expect(textoParaCompartir(`Reunión única de Navidad en San Miguel — ${URL_N}`, URL_N)).toBe(
      'Reunión única de Navidad en San Miguel',
    );
  });

  it('respeta un mensaje propio con el enlace al medio', () => {
    expect(
      textoParaCompartir(
        `Hola, acabo de leer esta noticia que me bendijo. Navidad — ${URL_N} ¡Te espero!`,
        URL_N,
      ),
    ).toBe('Hola, acabo de leer esta noticia que me bendijo. Navidad — ¡Te espero!');
  });

  it('deja igual un mensaje sin el enlace', () => {
    expect(textoParaCompartir('Reunión de Navidad', URL_N)).toBe('Reunión de Navidad');
  });

  it('nunca deja el enlace dentro del texto', () => {
    const t = textoParaCompartir(`${URL_N} — Reunión de Navidad`, URL_N);
    expect(t).not.toContain('https://');
    expect(t).toBe('Reunión de Navidad');
  });
});
