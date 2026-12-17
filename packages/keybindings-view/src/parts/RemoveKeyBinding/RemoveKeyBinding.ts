import type { KeyBindingsState } from '../KeyBindingsState/KeyBindingsState.ts'
import type { ParsedKeyBinding } from '../ParsedKeyBinding/ParsedKeyBinding.ts'
import { getItemAtIndex } from '../GetItemAtIndex/GetItemAtIndex.ts'
import * as PersistKeyBindings from '../PersistKeyBindings/PersistKeyBindings.ts'
import * as UpdateKeyBindings from '../UpdateKeyBindings/UpdateKeyBindings.ts'

export const removeKeyBinding = async (state: KeyBindingsState): Promise<KeyBindingsState> => {
  const { items, parsedKeyBindings, selectedIndex } = state
  const selectedItem = getItemAtIndex(items, selectedIndex)
  if (!selectedItem) {
    return state
  }
  const isSelectedItem = (item: ParsedKeyBinding): boolean => {
    return (
      item.command === selectedItem.command &&
      item.rawKey === selectedItem.rawKey &&
      item.when === selectedItem.when &&
      item.source === selectedItem.source
    )
  }
  const index = parsedKeyBindings.findIndex(isSelectedItem)
  if (index === -1) {
    return state
  }
  const updatedKeyBindings = parsedKeyBindings.toSpliced(index, 1)
  await PersistKeyBindings.persistKeyBindings(updatedKeyBindings)
  return UpdateKeyBindings.updateKeyBindings(state, updatedKeyBindings)
}
