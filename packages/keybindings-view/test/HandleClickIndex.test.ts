import { expect, test } from '@jest/globals'
import { WhenExpression } from '@lvce-editor/constants'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as HandleClickIndex from '../src/parts/HandleClickIndex/HandleClickIndex.ts'

test('handleClickIndex - focuses table and marks it as focused', async () => {
  const state = createDefaultState()
  const result = await HandleClickIndex.handleClickIndex(state, 1, false)
  expect(result.focus).toBe(WhenExpression.FocusKeyBindingsTable)
  expect(result.tableFocused).toBe(true)
  expect(result.selectedIndex).toBe(1)
  expect(result.focusedIndex).toBe(1)
})
