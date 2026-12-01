import { describe, expect, it } from 'vitest'
import { countMessage } from './count-message'

describe('countMessage', () => {
  it('keeps the singular and marks the number', () => {
    const m = countMessage('deleted', (n) => (n === 1 ? 'One removed.' : `${n} removed.`))
    expect(m).toEqual({ field: 'deleted', one: 'One removed.', other: '{n} removed.' })
  })
  it('works with Arabic text', () => {
    expect(countMessage('deleted', (n) => `حُذف ${n} سجلًا.`).other).toBe('حُذف {n} سجلًا.')
  })
})
