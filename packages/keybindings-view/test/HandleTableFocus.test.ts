import { expect, test } from '@jest/globals'
import { WhenExpression } from '@lvce-editor/constants'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as FocusInput from '../src/parts/FocusInput/FocusInput.ts'
import * as FocusKey from '../src/parts/FocusKey/FocusKey.ts'
import * as HandleClickIndex from '../src/parts/HandleClickIndex/HandleClickIndex.ts'
import * as HandleTableFocus from '../src/parts/HandleTableFocus/HandleTableFocus.ts'

test('handleTableFocus - focuses table from default state', async () => {
  const state = createDefaultState()
  const result = await HandleTableFocus.handleTableFocus(state)
  expect(result.focus).toBe(WhenExpression.FocusKeyBindingsTable)
  expect(result.tableFocused).toBe(true)
})

test('handleTableFocus - returns same state when table is already focused', async () => {
  const state = { ...createDefaultState(), focus: WhenExpression.FocusKeyBindingsTable, tableFocused: true }
  const result = await HandleTableFocus.handleTableFocus(state)
  expect(result).toBe(state)
})

test('handleTableFocus - ignores late table focus after focusInput', async () => {
  const state = createDefaultState()
  const clicked = await HandleClickIndex.handleClickIndex(state, 1, false)
  const focusedInput = FocusInput.focusInput(clicked)
  const result = await HandleTableFocus.handleTableFocus(focusedInput)
  expect(result.focus).toBe(FocusKey.Input)
  expect(result.tableFocused).toBe(false)
})

test('handleTableFocus - late table focus after click keeps table focus', async () => {
  const state = createDefaultState()
  const clicked = await HandleClickIndex.handleClickIndex(state, 1, false)
  const result = await HandleTableFocus.handleTableFocus(clicked)
  expect(result).toBe(clicked)
})
