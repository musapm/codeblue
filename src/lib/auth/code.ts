/** One-time codes typed by people (two-step sign-in). */

// Phones with an Arabic keyboard type Arabic-Indic (٠-٩) or Eastern Arabic-Indic (۰-۹) digits, and
// some apps show the code with a space in the middle: both are accepted.
export function normalizeCode(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06f0-\u06f9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\s-]/g, '')
}
