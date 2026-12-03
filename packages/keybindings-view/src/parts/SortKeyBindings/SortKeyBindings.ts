import type { ParsedKeyBinding } from '../ParsedKeyBinding/ParsedKeyBinding.ts'
import { compareByName, compareByPrecedence } from '../CompareKeyBinding/CompareKeyBinding.ts'

type SortableKeyBinding = Pick<ParsedKeyBinding, 'command' | 'when'>
type CompareFn = (a: SortableKeyBinding, b: SortableKeyBinding) => number

const getCompareFn = (isSortingByPrecedence: boolean): CompareFn => {
  const sortFn = isSortingByPrecedence ? compareByPrecedence : compareByName
  return sortFn
}

export const sortKeyBindings = <T extends SortableKeyBinding>(parsedKeyBindings: readonly T[], isSortingByPrecedence: boolean): readonly T[] => {
  const sortFn = getCompareFn(isSortingByPrecedence)
  const sorted = parsedKeyBindings.toSorted(sortFn)
  return sorted
}
