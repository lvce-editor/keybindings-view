import type { ParsedKeyBinding } from '../ParsedKeyBinding/ParsedKeyBinding.ts'

type Matches = Pick<ParsedKeyBinding, 'commandMatches' | 'keyMatches'>

export const withEmptyMatches = <T>(keyBindings: readonly T[]): readonly (T & Matches)[] => {
  return keyBindings.map((keyBinding) => ({ ...keyBinding, commandMatches: [], keyMatches: [] }))
}
