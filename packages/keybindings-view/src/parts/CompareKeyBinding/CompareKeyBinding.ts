import type { ParsedKeyBinding } from '../ParsedKeyBinding/ParsedKeyBinding.ts'
export const compareByPrecedence = (a: Pick<ParsedKeyBinding, 'when'>, b: Pick<ParsedKeyBinding, 'when'>): number => {
  const aWhen = Number(a.when || 0)
  const bWhen = Number(b.when || 0)
  return bWhen - aWhen
}

export const compareByName = (a: Pick<ParsedKeyBinding, 'command'>, b: Pick<ParsedKeyBinding, 'command'>): number => {
  return a.command.localeCompare(b.command)
}
