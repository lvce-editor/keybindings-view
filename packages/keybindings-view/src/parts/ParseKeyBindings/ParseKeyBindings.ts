import type { KeyBinding } from '../KeyBinding/KeyBinding.ts'
import type { ParsedKeyBinding } from '../ParsedKeyBinding/ParsedKeyBinding.ts'
import * as ParseKeyBinding from '../ParseKeyBinding/ParseKeyBinding.ts'

export const parseKeyBindings = (keyBindings: readonly KeyBinding[]): readonly ParsedKeyBinding[] => {
  return keyBindings.map(ParseKeyBinding.parseKeyBinding)
}
