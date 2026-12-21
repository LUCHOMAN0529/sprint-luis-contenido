// Pruebas de HU-09. Ejecutar con: npx vitest run pruebas
import { describe, expect, it } from 'vitest'
import { calcularEstados, formatearFecha, formatearRango, type FechaClave } from '../src/data/fechas'
import { contarPalabras } from '../src/data/conferencistas'
import { esPendiente } from '../src/data/pendiente'

const lista: FechaClave[] = [
  { id: 'a', titulo: 'A', fecha: '2027-01-10' },
  { id: 'b', titulo: 'B', fecha: '2027-03-01' },
  { id: 'c', titulo: 'C', fecha: '2027-05-01' },
  { id: 'd', titulo: 'D', fecha: 'PENDIENTE' },
  { id: 'e', titulo: 'Evento', fecha: '2027-06-16', fechaFin: '2027-06-18' },
]

describe('calcularEstados', () => {
  it('marca vencidas, la próxima y las futuras', () => {
    expect(calcularEstados(lista, '2027-02-01')).toEqual({ a: 'vencida', b: 'proxima', c: 'futura', d: 'pendiente', e: 'futura' })
  })
  it('una fecha sigue abierta durante su propio día', () => {
    expect(calcularEstados(lista, '2027-03-01').b).toBe('proxima')
    expect(calcularEstados(lista, '2027-03-02').b).toBe('vencida')
  })
  it('un rango queda abierto hasta su último día', () => {
    expect(calcularEstados(lista, '2027-06-17').e).toBe('proxima')
    expect(calcularEstados(lista, '2027-06-19').e).toBe('vencida')
  })
})

describe('formatearFecha', () => {
  it('formatea en español', () => {
    expect(formatearFecha('2027-06-16')).toBe('16 de junio de 2027')
  })
  it('junta un rango del mismo mes', () => {
    expect(formatearRango('2027-06-16', '2027-06-18')).toBe('16 al 18 de junio de 2027')
    expect(formatearRango('2027-06-30', '2027-07-02')).toBe('30 de junio de 2027 al 2 de julio de 2027')
    expect(formatearRango('2027-05-01')).toBe('1 de mayo de 2027')
  })
  it('muestra Por definir si falta la fecha', () => {
    expect(formatearFecha('PENDIENTE')).toBe('Por definir')
  })
})

describe('utilidades', () => {
  it('detecta datos pendientes', () => {
    expect(esPendiente('PENDIENTE: nombre')).toBe(true)
    expect(esPendiente('Universidad X')).toBe(false)
  })
  it('cuenta palabras de la biografía', () => {
    expect(contarPalabras('  uno dos  tres ')).toBe(3)
  })
})

import { fechasClave, INAUGURACION } from '../src/data/fechas'
describe('datos oficiales', () => {
  it('el congreso va del 16 al 18 de junio de 2027', () => {
    const ev = fechasClave.find((f) => f.id === 'evento')
    expect(ev?.fecha).toBe('2027-06-16')
    expect(ev?.fechaFin).toBe('2027-06-18')
  })
  it('la inauguración es a las 8:30 a. m. de Colombia', () => {
    expect(new Date(INAUGURACION).toISOString()).toBe('2027-06-16T13:30:00.000Z')
  })
})
