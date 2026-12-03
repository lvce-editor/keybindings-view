import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { KeyBinding } from '../KeyBinding/KeyBinding.ts'

export const getKeyBindings = (): Promise<readonly KeyBinding[]> => {
  return RendererWorker.invoke('KeyBindingsInitial.getKeyBindings')
}
