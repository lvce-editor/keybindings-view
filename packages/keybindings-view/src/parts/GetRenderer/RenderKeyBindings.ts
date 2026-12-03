import { ViewletCommand } from '@lvce-editor/constants'
import type { KeyBindingsState } from '../KeyBindingsState/KeyBindingsState.ts'
import type { VirtualDomNode } from '../VirtualDomNode/VirtualDomNode.ts'
import * as GetKeyBindingsVirtualDom from '../GetKeyBindingsVirtualDom/GetKeyBindingsVirtualDom.ts'
import * as GetScrollBarSize from '../GetScrollBarSize/GetScrollBarSize.ts'
import * as GetVisibleKeyBindings from '../GetVisibleKeyBindings/GetVisibleKeyBindings.ts'

export const renderKeyBindings = (
  oldState: KeyBindingsState,
  newState: KeyBindingsState,
): readonly [typeof ViewletCommand.SetDom2, number, readonly VirtualDomNode[]] => {
  const {
    columnWidth1,
    columnWidth2,
    columnWidth3,
    editingWhenExpression,
    finalDeltaY,
    focusedIndex,
    height,
    initial,
    isRecordingKeys,
    isSortingByPrecedence,
    itemHeight,
    items,
    maxLineY,
    minLineY,
    placeholder,
    searchHeaderHeight,
    selectedIndex,
    tableHeaderHeight,
    uid,
    value,
  } = newState
  if (initial) {
    return [ViewletCommand.SetDom2, uid, []]
  }
  const percent = finalDeltaY === 0 ? 0 : newState.deltaY / finalDeltaY
  const listHeight = height - tableHeaderHeight - searchHeaderHeight
  const total = items.length
  const contentHeight = total * itemHeight
  const scrollBarThumbHeight = GetScrollBarSize.getScrollBarSize(listHeight, contentHeight, newState.minimumSliderSize)
  const scrollBarThumbTop = (listHeight - scrollBarThumbHeight) * percent

  const displayKeyBindings = GetVisibleKeyBindings.getVisibleKeyBindings(items, minLineY, maxLineY, selectedIndex, editingWhenExpression)
  const hasValue = value.length > 0
  const tableDom = GetKeyBindingsVirtualDom.getKeyBindingsVirtualDom(
    items.length,
    displayKeyBindings,
    columnWidth1,
    columnWidth2,
    columnWidth3,
    scrollBarThumbHeight,
    scrollBarThumbTop,
    isRecordingKeys,
    isSortingByPrecedence,
    hasValue,
    focusedIndex,
    newState.tableFocused,
    placeholder,
  )
  return [ViewletCommand.SetDom2, uid, tableDom]
}
