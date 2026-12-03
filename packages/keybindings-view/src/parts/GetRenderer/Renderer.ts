import type { KeyBindingsState } from '../KeyBindingsState/KeyBindingsState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export interface Renderer {
  (oldState: KeyBindingsState, newState: KeyBindingsState): RenderCommand
}
