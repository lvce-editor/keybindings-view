import { expect, test } from '@jest/globals'
import type { KeyBindingsState } from '../src/parts/KeyBindingsState/KeyBindingsState.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as DiffKeyBindings from '../src/parts/DiffKeyBindings/DiffKeyBindings.ts'
import { parseKeyBindings } from '../src/parts/ParseKeyBindings/ParseKeyBindings.ts'

const createState = (): KeyBindingsState => {
  const commonItems = parseKeyBindings([1, 2, 3].map((key) => ({ command: `test.${key}`, key })))
  return {
    ...createDefaultState(),
    columnWidth1: 100,
    columnWidth2: 200,
    columnWidth3: 300,
    editingWhenExpression: false,
    focusedIndex: 0,
    isRecordingKeys: false,
    isSortingByPrecedence: false,
    items: commonItems,
    maxLineY: 3,
    minLineY: 0,
    selectedIndex: 0,
  }
}

test('isEqual - identical keybinding-related fields', () => {
  const state = createState()
  const a = state
  const b = state
  expect(DiffKeyBindings.isEqual(a, b)).toBe(true)
})

test('isEqual - change items reference -> not equal', () => {
  const state = createState()
  const a = state
  const b = { ...state, items: [...state.items] }
  expect(DiffKeyBindings.isEqual(a, b)).toBe(false)
})
