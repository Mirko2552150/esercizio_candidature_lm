import { describe, it, expect } from 'vitest'
import { initialsName } from './user.utils'
describe('initialsName', () => {
    it('dovrebbe generare le iniziali corrette per nome e cognome', () => {
        expect(initialsName('Mario Rossi')).toBe('MR')
    })
    it('dovrebbe gestire nomi singoli', () => {
        expect(initialsName('Mario')).toBe('M')
    })
    it('dovrebbe ignorare i prefissi come Mr., Dr., ecc.', () => {
        expect(initialsName('Mr. Mario Rossi')).toBe('MR')
        expect(initialsName('Dr. House')).toBe('H')
        expect(initialsName('MISS Alice White')).toBe('AW')
    })
    it('dovrebbe restituire una stringa vuota se il nome è nullo o vuoto', () => {
        expect(initialsName('')).toBe('')
    })
    it('dovrebbe gestire nomi con più spazi o formattazione strana', () => {
        expect(initialsName('  Mario   Rossi  ')).toBe('MR')
    })
})