import { terminate } from '@lvce-editor/viewlet-registry'
import { acceptWhenExpression } from '../AcceptWhenExpression/AcceptWhenExpression.ts'
import * as AddKeyBinding from '../AddKeyBinding/AddKeyBinding.ts'
import { cancelEditingWhenExpression } from '../CancelEditingWhenExpression/CancelEditingWhenExpression.ts'
import * as ChangeKeyBinding from '../ChangeKeyBinding/ChangeKeyBinding.ts'
import * as ChangeWhenExpression from '../ChangeWhenExpression/ChangeWhenExpression.ts'
import * as ClearInput from '../ClearInput/ClearInput.ts'
import * as Copy from '../Copy/Copy.ts'
import * as CopyCommandId from '../CopyCommandId/CopyCommandId.ts'
import * as CopyCommandTitle from '../CopyCommandTitle/CopyCommandTitle.ts'
import * as Create from '../Create/Create.ts'
import * as Diff2 from '../Diff2/Diff2.ts'
import * as Dispose from '../Dispose/Dispose.ts'
import * as FocusFirst from '../FocusFirst/FocusFirst.ts'
import * as FocusInput from '../FocusInput/FocusInput.ts'
import * as FocusLast from '../FocusLast/FocusLast.ts'
import * as FocusNext from '../FocusNext/FocusNext.ts'
import * as FocusPrevious from '../FocusPrevious/FocusPrevious.ts'
import * as GetKeyBindings from '../GetKeyBindings/GetKeyBindings.ts'
import * as GetMenuEntries from '../GetMenuEntries/GetMenuEntries.ts'
import { getMenuEntryIds } from '../GetMenuEntryIds/GetMenuEntryIds.ts'
import * as HandleClick from '../HandleClick/HandleClick.ts'
import { handleClickIndex } from '../HandleClickIndex/HandleClickIndex.ts'
import * as HandleContextMenu from '../HandleContextMenu/HandleContextMenu.ts'
import * as HandleDefineKeyBindingDisposed from '../HandleDefineKeyBindingDisposed/HandleDefineKeyBindingDisposed.ts'
import * as HandleDoubleClick from '../HandleDoubleClick/HandleDoubleClick.ts'
import * as HandleEscape from '../HandleEscape/HandleEscape.ts'
import * as HandleInput from '../HandleInput/HandleInput.ts'
import * as HandleInputFocus from '../HandleInputFocus/HandleInputFocus.ts'
import * as HandleKeyDown from '../HandleKeyDown/HandleKeyDown.ts'
import { handleMessagePort } from '../HandleMessagePort/HandleMessagePort.ts'
import * as HandleResizerClick from '../HandleResizerClick/HandleResizerClick.ts'
import * as HandleResizerMove from '../HandleResizerMove/HandleResizerMove.ts'
import { handleResizerPointerUp } from '../HandleResizerPointerUp/HandleResizerPointerUp.ts'
import * as HandleScrollBarPointerDown from '../HandleScrollBarPointerDown/HandleScrollBarPointerDown.ts'
import * as HandleScrollBarPointerMove from '../HandleScrollBarPointerMove/HandleScrollBarPointerMove.ts'
import { handleScrollBarPointerUp } from '../HandleScrollBarPointerUp/HandleScrollBarPointerUp.ts'
import * as HandleSearchActionClick from '../HandleSearchActionClick/HandleSearchActionClick.ts'
import { handleSearchHeaderContextMenu } from '../HandleSearchHeaderContextMenu/HandleSearchHeaderContextMenu.ts'
import * as HandleTableBlur from '../HandleTableBlur/HandleTableBlur.ts'
import { handleTableFocus } from '../HandleTableFocus/HandleTableFocus.ts'
import * as HandleWheel from '../HandleWheel/HandleWheel.ts'
import { handleWhenexpressionInputBlur } from '../HandleWhenExpressionInputBlur/HandleWhenExpressionInputBlur.ts'
import { initialize } from '../Initialize/Initialize.ts'
import * as WrapCommand from '../KeyBindingsStates/KeyBindingsStates.ts'
import { getCommandIds } from '../KeyBindingsStates/KeyBindingsStates.ts'
import { focusIndex } from '../ListFocusIndex/ListFocusIndex.ts'
import * as LoadContent from '../LoadContent/LoadContent.ts'
import * as RemoveKeyBinding from '../RemoveKeyBinding/RemoveKeyBinding.ts'
import * as Render3 from '../Render3/Render3.ts'
import * as RenderEventListeners from '../RenderEventListeners/RenderEventListeners.ts'
import * as ResetKeyBinding from '../ResetKeyBinding/ResetKeyBinding.ts'
import * as Resize from '../Resize/Resize.ts'
import * as SaveState from '../SaveState/SaveState.ts'
import * as SetDeltaY from '../SetDeltaY/SetDeltaY.ts'
import { showSameKeyBindings } from '../ShowSameKeyBindings/ShowSameKeyBindings.ts'
import * as SortByPrecedence from '../SortByPrecedence/SortByPrecedence.ts'
import * as StartRecordingKeys from '../StartRecordingKeys/StartRecordingKeys.ts'
import * as StopRecordingKeys from '../StopRecordingKeys/StopRecordingKeys.ts'
import * as ToggleRecordingKeys from '../ToggleRecordingKeys/ToggleRecordingKeys.ts'

const handleDirectMessagePort = (port: MessagePort, setAsRendererProcess = true): Promise<void> =>
  handleMessagePort(port, commandMap, setAsRendererProcess)

export const commandMap = {
  'KeyBindings.acceptWhenExpression': WrapCommand.wrapCommand(acceptWhenExpression),
  'KeyBindings.addKeyBinding': WrapCommand.wrapCommand(AddKeyBinding.addKeyBinding),
  'KeyBindings.cancelEditingWhenExpression': WrapCommand.wrapCommand(cancelEditingWhenExpression),
  'KeyBindings.changeKeyBinding': WrapCommand.wrapCommand(ChangeKeyBinding.changeKeyBinding),
  'KeyBindings.changeWhenExpression': WrapCommand.wrapCommand(ChangeWhenExpression.changeWhenExpression),
  'KeyBindings.clearInput': WrapCommand.wrapCommand(ClearInput.clearInput),
  'KeyBindings.copy': WrapCommand.wrapCommand(Copy.copy),
  'KeyBindings.copyCommandId': WrapCommand.wrapCommand(CopyCommandId.copyCommandId),
  'KeyBindings.copyCommandTitle': WrapCommand.wrapCommand(CopyCommandTitle.copyCommandTitle),
  'KeyBindings.create': Create.create,
  'KeyBindings.diff2': Diff2.diff2,
  'KeyBindings.dispose': Dispose.dispose,
  'KeyBindings.focusFirst': WrapCommand.wrapCommand(FocusFirst.focusFirst),
  'KeyBindings.focusIndex': WrapCommand.wrapCommand(focusIndex),
  'KeyBindings.focusInput': WrapCommand.wrapCommand(FocusInput.focusInput),
  'KeyBindings.focusLast': WrapCommand.wrapCommand(FocusLast.focusLast),
  'KeyBindings.focusNext': WrapCommand.wrapCommand(FocusNext.focusNext),
  'KeyBindings.focusPrevious': WrapCommand.wrapCommand(FocusPrevious.focusPrevious),
  'KeyBindings.getCommandIds': getCommandIds,
  'KeyBindings.getKeyBindings': GetKeyBindings.getKeyBindings,
  'KeyBindings.getMenuEntries': GetMenuEntries.getMenuEntries,
  'KeyBindings.getMenuEntryIds': getMenuEntryIds,
  'KeyBindings.handleClick': WrapCommand.wrapCommand(HandleClick.handleClick),
  'KeyBindings.handleClickIndex': WrapCommand.wrapCommand(handleClickIndex),
  'KeyBindings.handleContextMenu': WrapCommand.wrapCommand(HandleContextMenu.handleContextMenu),
  'KeyBindings.handleDefineKeyBindingDisposed': WrapCommand.wrapCommand(HandleDefineKeyBindingDisposed.handleDefineKeyBindingDisposed),
  'KeyBindings.handleDoubleClick': WrapCommand.wrapCommand(HandleDoubleClick.handleDoubleClick),
  'KeyBindings.handleEscape': WrapCommand.wrapCommand(HandleEscape.handleEscape),
  'KeyBindings.handleInput': WrapCommand.wrapCommand(HandleInput.handleInput),
  'KeyBindings.handleInputFocus': WrapCommand.wrapCommand(HandleInputFocus.handleInputFocus),
  'KeyBindings.handleKeyDown': WrapCommand.wrapCommand(HandleKeyDown.handleKeyDown),
  'KeyBindings.handleMessagePort': handleDirectMessagePort,
  'KeyBindings.handleResizerClick': WrapCommand.wrapCommand(HandleResizerClick.handleResizerClick),
  'KeyBindings.handleResizerMove': WrapCommand.wrapCommand(HandleResizerMove.handleResizerMove),
  'KeyBindings.handleResizerPointerUp': WrapCommand.wrapCommand(handleResizerPointerUp),
  'KeyBindings.handleScrollBarPointerDown': WrapCommand.wrapCommand(HandleScrollBarPointerDown.handleScrollBarPointerDown),
  'KeyBindings.handleScrollBarPointerMove': WrapCommand.wrapCommand(HandleScrollBarPointerMove.handleScrollBarPointerMove),
  'KeyBindings.handleScrollBarPointerUp': WrapCommand.wrapCommand(handleScrollBarPointerUp),
  'KeyBindings.handleSearchActionClick': WrapCommand.wrapCommand(HandleSearchActionClick.handleSearchActionClick),
  'KeyBindings.handleSearchHeaderContextMenu': WrapCommand.wrapCommand(handleSearchHeaderContextMenu),
  'KeyBindings.handleTableBlur': WrapCommand.wrapCommand(HandleTableBlur.handleTableBlur),
  'KeyBindings.handleTableFocus': WrapCommand.wrapCommand(handleTableFocus),
  'KeyBindings.handleWheel': WrapCommand.wrapCommand(HandleWheel.handleWheel),
  'KeyBindings.handleWhenExpressionInputBlur': WrapCommand.wrapCommand(handleWhenexpressionInputBlur),
  'KeyBindings.initialize': initialize,
  'KeyBindings.loadContent': WrapCommand.wrapCommand(LoadContent.loadContent),
  'KeyBindings.removeKeyBinding': WrapCommand.wrapCommand(RemoveKeyBinding.removeKeyBinding),
  'KeyBindings.render3': Render3.render3,
  'KeyBindings.renderEventListeners': RenderEventListeners.renderEventListeners,
  'KeyBindings.resetKeyBinding': WrapCommand.wrapCommand(ResetKeyBinding.resetKeyBinding),
  'KeyBindings.resize': WrapCommand.wrapCommand(Resize.resize),
  'KeyBindings.saveState': WrapCommand.wrapGetter(SaveState.saveState),
  'KeyBindings.setDeltaY': WrapCommand.wrapCommand(SetDeltaY.setDeltaY),
  'KeyBindings.showSameKeyBindings': WrapCommand.wrapCommand(showSameKeyBindings),
  'KeyBindings.sortByPrecedence': WrapCommand.wrapCommand(SortByPrecedence.sortByPrecedence),
  'KeyBindings.startRecordingKeys': WrapCommand.wrapCommand(StartRecordingKeys.startRecordingKeys),
  'KeyBindings.stopRecordingKeys': WrapCommand.wrapCommand(StopRecordingKeys.stopRecordingKeys),
  'KeyBindings.terminate': terminate,
  'KeyBindings.toggleRecordingKeys': WrapCommand.wrapCommand(ToggleRecordingKeys.toggleRecordingKeys),
}
