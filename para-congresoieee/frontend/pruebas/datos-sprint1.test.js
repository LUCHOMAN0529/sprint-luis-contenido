// Pruebas de HU-09 y utilidades de las secciones de contenido.
// Ejecutar (sin instalar nada en package.json): npx -y -p vitest vitest run pruebas
import { describe, expect, it } from 'vitest'
import { congreso } from '../src/data/congreso.js'
import {
  calcularEstados,
  fechasClave,
  formatearFecha,
  formatearRango,
  INAUGURACION,
} from '../src/data/fechas.js'
import { contarPalabras } from '../src/data/conferencistas.js'
import { esPendiente } from '../src/data/pendiente.js'

const lista = [
  { id: 'a', titulo: 'A', fecha: '2027-01-10' },
  { id: 'b', titulo: 'B', fecha: '2027-03-01' },
  { id: 'c', titulo: 'C', fecha: '2027-05-01' },
  { id: 'd', titulo: 'D', fecha: 'PENDIENTE' },
  { id: 'e', titulo: 'Evento', fecha: '2027-08-26', fechaFin: '2027-08-28' },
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
    expect(calcularEstados(lista, '2027-08-27').e).toBe('proxima')
    expect(calcularEstados(lista, '2027-08-29').e).toBe('vencida')
  })
})

describe('formato de fechas', () => {
  it('formatea en español', () => {
    expect(formatearFecha('2027-08-26')).toBe('26 de agosto de 2027')
  })
  it('junta un rango del mismo mes', () => {
    expect(formatearRango('2027-08-26', '2027-08-28')).toBe('26 al 28 de agosto de 2027')
    expect(formatearRango('2027-06-30', '2027-07-02')).toBe('30 de junio de 2027 al 2 de julio de 2027')
    expect(formatearRango('2027-05-01')).toBe('1 de mayo de 2027')
  })
  it('muestra Por definir si falta la fecha', () => {
    expect(formatearFecha('PENDIENTE')).toBe('Por definir')
  })
})

describe('una sola fuente de fechas', () => {
  it('el congreso en Fechas clave coincide con congreso.js (cuenta regresiva)', () => {
    const ev = fechasClave.find((f) => f.id === 'evento')
    expect(ev.fecha).toBe(congreso.fechaISO.slice(0, 10))
    expect(INAUGURACION).toBe(congreso.fechaISO)
  })
  it('el último día sale de cifras.dias', () => {
    const ev = fechasClave.find((f) => f.id === 'evento')
    const dias = (Date.parse(ev.fechaFin ?? ev.fecha) - Date.parse(ev.fecha)) / 86400000 + 1
    expect(dias).toBe(congreso.cifras.dias)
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
