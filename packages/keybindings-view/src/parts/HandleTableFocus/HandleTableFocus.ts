import { WhenExpression } from '@lvce-editor/constants'
import type { KeyBindingsState } from '../KeyBindingsState/KeyBindingsState.ts'
import * as FocusKey from '../FocusKey/FocusKey.ts'

export const handleTableFocus = async (state: KeyBindingsState): Promise<KeyBindingsState> => {
  const { focus, tableFocused } = state
  if (tableFocused && focus === WhenExpression.FocusKeyBindingsTable) {
    return state
  }
  // An explicit focus on the input (KeyBindings.focusInput) can be followed by a table
  // focus event that was dispatched before that command was processed. Ignore it so the
  // stale event cannot move focus back to the table.
  if (focus === FocusKey.Input) {
    return state
  }
  return {
    ...state,
    focus: WhenExpression.FocusKeyBindingsTable,
    tableFocused: true,
  }
}
