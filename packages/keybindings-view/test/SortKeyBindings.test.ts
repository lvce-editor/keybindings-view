import { expect, test } from '@jest/globals'
import * as SortKeyBindings from '../src/parts/SortKeyBindings/SortKeyBindings.ts'

test('sortKeyBindings - by name when precedence is false', () => {
  const items = [{ command: 'b' }, { command: 'a' }] as const
  const sorted = SortKeyBindings.sortKeyBindings(items, false)
  expect(sorted.map((x) => x.command)).toStrictEqual(['a', 'b'])
})

test('sortKeyBindings - by precedence when precedence is true', () => {
  const items = [
    { command: 'a', when: 0 },
    { command: 'b', when: 10 },
  ] as const
  const sorted = SortKeyBindings.sortKeyBindings(items, true)
  expect(sorted.map((x) => x.command)).toStrictEqual(['b', 'a'])
})
