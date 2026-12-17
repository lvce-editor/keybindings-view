import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { KeyBindingsState } from '../KeyBindingsState/KeyBindingsState.ts'
import { getItemAtIndex } from '../GetItemAtIndex/GetItemAtIndex.ts'

export const copyCommandId = async (state: KeyBindingsState): Promise<KeyBindingsState> => {
  const { focusedIndex, items } = state
  const item = getItemAtIndex(items, focusedIndex)
  if (!item) {
    return state
  }
  const { command } = item
  await RendererWorker.writeClipBoardText(command)
  return state
}
