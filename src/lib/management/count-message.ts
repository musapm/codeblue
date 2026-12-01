import type { CountMessage } from '@/components/management/action-form'

const SENTINEL = 987654321

/**
 * Turns a dictionary function such as `(n) => \`${n} records removed.\`` into strings a Client
 * Component can receive (functions cannot cross from a Server Component). `{n}` marks the number.
 */
export function countMessage(field: string, fn: (n: number) => string): CountMessage {
  return { field, one: fn(1), other: fn(SENTINEL).replace(String(SENTINEL), '{n}') }
}
