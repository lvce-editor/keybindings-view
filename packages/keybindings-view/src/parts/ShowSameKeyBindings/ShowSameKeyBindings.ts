import type { KeyBindingsState } from '../KeyBindingsState/KeyBindingsState.ts'
import { getItemAtIndex } from '../GetItemAtIndex/GetItemAtIndex.ts'
import * as GetKeyModifierPrefix from '../GetKeyModifierPrefix/GetKeyModifierPrefix.ts'
import * as HandleInput from '../HandleInput/HandleInput.ts'
import * as InputSource from '../InputSource/InputSource.ts'

export const showSameKeyBindings = async (state: KeyBindingsState): Promise<KeyBindingsState> => {
  const { items, selectedIndex } = state
  const item = getItemAtIndex(items, selectedIndex)
  if (!item) {
    return state
  }
  const { isAlt = false, isCtrl, isShift, key } = item
  const prefix = GetKeyModifierPrefix.getKeyModifierPrefix(isAlt, isCtrl, isShift, false)
  const unspaced = `${prefix}${key}`
  const spaced = unspaced.replaceAll('+', ' + ')
  const value = `"${spaced}"`
  const newState = HandleInput.handleInput(state, value)
  return {
    ...newState,
    inputSource: InputSource.Script,
  }
}
