import type { ParsedKeyBinding } from '../ParsedKeyBinding/ParsedKeyBinding.ts'
import * as GetKeyModifierPrefix from '../GetKeyModifierPrefix/GetKeyModifierPrefix.ts'

export const filterKeyBindingsByKeyBinding = <T extends Pick<ParsedKeyBinding, 'isAlt' | 'isCtrl' | 'isShift' | 'key'>>(
  keyBindings: readonly T[],
  value: string,
): readonly (T & Pick<ParsedKeyBinding, 'commandMatches' | 'keyMatches'>)[] => {
  const exact = value.slice(1, -1).toLowerCase()
  const filteredKeyBindings = []
  for (const keyBinding of keyBindings) {
    const { key } = keyBinding
    const isAlt = Boolean(keyBinding.isAlt)
    const isCtrl = keyBinding.isCtrl
    const isShift = keyBinding.isShift
    const prefix = GetKeyModifierPrefix.getKeyModifierPrefix(isAlt, isCtrl, isShift, false)
    const combinedUnspaced = `${prefix}${key}`
    const combinedSpaced = combinedUnspaced.replaceAll('+', ' + ')
    if (combinedSpaced.toLowerCase() === exact || key.toLowerCase() === exact) {
      filteredKeyBindings.push({
        ...keyBinding,
        commandMatches: [],
        keyMatches: [],
      })
    }
  }
  return filteredKeyBindings
}
