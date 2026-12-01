import { describe, expect, it } from 'vitest'
import { normalizeCode } from './code'

describe('normalizeCode', () => {
  it('keeps western digits', () => expect(normalizeCode('123456')).toBe('123456'))
  it('converts Arabic-Indic digits', () => expect(normalizeCode('١٢٣٤٥٦')).toBe('123456'))
  it('converts Eastern Arabic-Indic digits', () => expect(normalizeCode('۱۲۳۴۵۶')).toBe('123456'))
  it('removes spaces and dashes', () => expect(normalizeCode(' 123 456 ')).toBe('123456'))
  it('ignores non-strings', () => expect(normalizeCode(null)).toBe(''))
})
