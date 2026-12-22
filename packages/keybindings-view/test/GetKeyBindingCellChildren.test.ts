import { expect, test } from '@jest/globals'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import * as GetKeyBindingCellChildren from '../src/parts/GetKeyBindingCellChildren/GetKeyBindingCellChildren.ts'
import * as VirtualDomElements from '../src/parts/VirtualDomElements/VirtualDomElements.ts'

test('getKeyBindingCellChildren - no modifiers', () => {
  const keyBinding = {
    isCtrl: false,
    isShift: false,
    key: 'A',
  }
  expect(GetKeyBindingCellChildren.getKeyBindingCellChildren(keyBinding)).toStrictEqual({
    childCount: 1,
    children: [
      {
        childCount: 1,
        className: ClassNames.Key,
        type: VirtualDomElements.Kbd,
      },
      {
        childCount: 0,
        text: 'A',
        type: 12,
      },
    ],
  })
})

test('getKeyBindingCellChildren - ctrl only', () => {
  const keyBinding = {
    isCtrl: true,
    isShift: false,
    key: 'A',
  }
  expect(GetKeyBindingCellChildren.getKeyBindingCellChildren(keyBinding)).toStrictEqual({
    childCount: 3,
    children: [
      {
        childCount: 1,
        className: ClassNames.Key,
        type: VirtualDomElements.Kbd,
      },
      {
        childCount: 0,
        text: 'Ctrl',
        type: VirtualDomElements.Text,
      },
      {
        childCount: 0,
        text: '+',
        type: VirtualDomElements.Text,
      },
      {
        childCount: 1,
        className: ClassNames.Key,
        type: VirtualDomElements.Kbd,
      },
      {
        childCount: 0,
        text: 'A',
        type: VirtualDomElements.Text,
      },
    ],
  })
})

test('getKeyBindingCellChildren - shift only', () => {
  const keyBinding = {
    isCtrl: false,
    isShift: true,
    key: 'A',
  }
  expect(GetKeyBindingCellChildren.getKeyBindingCellChildren(keyBinding)).toStrictEqual({
    childCount: 3,
    children: [
      {
        childCount: 1,
        className: ClassNames.Key,
        type: VirtualDomElements.Kbd,
      },
      {
        childCount: 0,
        text: 'Shift',
        type: VirtualDomElements.Text,
      },
      {
        childCount: 0,
        text: '+',
        type: VirtualDomElements.Text,
      },
      {
        childCount: 1,
        className: ClassNames.Key,
        type: VirtualDomElements.Kbd,
      },
      {
        childCount: 0,
        text: 'A',
        type: VirtualDomElements.Text,
      },
    ],
  })
})

test('getKeyBindingCellChildren - ctrl + shift', () => {
  const keyBinding = {
    isCtrl: true,
    isShift: true,
    key: 'A',
  }
  expect(GetKeyBindingCellChildren.getKeyBindingCellChildren(keyBinding)).toStrictEqual({
    childCount: 5,
    children: [
      {
        childCount: 1,
        className: ClassNames.Key,
        type: VirtualDomElements.Kbd,
      },
      {
        childCount: 0,
        text: 'Ctrl',
        type: VirtualDomElements.Text,
      },
      {
        childCount: 0,
        text: '+',

        type: VirtualDomElements.Text,
      },
      {
        childCount: 1,
        className: ClassNames.Key,
        type: VirtualDomElements.Kbd,
      },
      {
        childCount: 0,
        text: 'Shift',
        type: VirtualDomElements.Text,
      },
      {
        childCount: 0,
        text: '+',
        type: VirtualDomElements.Text,
      },
      {
        childCount: 1,
        className: ClassNames.Key,
        type: VirtualDomElements.Kbd,
      },
      {
        childCount: 0,
        text: 'A',
        type: VirtualDomElements.Text,
      },
    ],
  })
})
