import type { ParsedKeyBinding } from '../ParsedKeyBinding/ParsedKeyBinding.ts'
import * as FilterKeyBinding from '../FilterKeyBinding/FilterKeyBinding.ts'

export const filterKeyBindingsDefault = <T extends Pick<ParsedKeyBinding, 'command' | 'key'>>(
  keyBindings: readonly T[],
  value: string,
): readonly (T & Pick<ParsedKeyBinding, 'commandMatches' | 'keyMatches'>)[] => {
  const filteredKeyBindings = []
  for (const keyBinding of keyBindings) {
    const { command, key } = keyBinding
    const commandMatches = FilterKeyBinding.filterKeyBinding(value, command)
    const keyMatches = FilterKeyBinding.filterKeyBinding(value, key)
    if (commandMatches.length > 0 || keyMatches.length > 0) {
      filteredKeyBindings.push({
        ...keyBinding,
        commandMatches,
        keyMatches,
      })
    }
  }
  return filteredKeyBindings
}
