import { ViewletCommand } from '@lvce-editor/constants'
import type { KeyBindingsState } from '../KeyBindingsState/KeyBindingsState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as InputName from '../InputName/InputName.ts'

export const renderWhenExpressionValue = (oldState: KeyBindingsState, newState: KeyBindingsState): RenderCommand => {
  const { uid, whenExpressionText } = newState
  return [ViewletCommand.SetValueByName, uid, InputName.WhenExpression, whenExpressionText]
}
