import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.change-keybinding'

export const test: Test = async ({ Command, expect, KeyBindingsEditor, Locator, Main }) => {
  // arrange
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.handleClickClose')
  await KeyBindingsEditor.focusFirst()

  // act
  await KeyBindingsEditor.handleDoubleClick(70, 145)
  const defineKeyBindingWidget = Locator('.Viewlet.DefineKeyBinding')
  await expect(defineKeyBindingWidget).toBeVisible()
  const defineKeyBindingInput = defineKeyBindingWidget.locator('input')
  const viewletStates = await Command.execute('Viewlet.getAllStates')
  const defineKeyBindingState = Object.values(viewletStates as Record<string, Readonly<{ message?: string; uid: number }>>).find(
    (candidate) => candidate.message === 'Press Desired Key Combination, Then Press Enter',
  )
  if (!defineKeyBindingState) {
    throw new Error('Define keybinding state not found')
  }
  const defineKeyBindingUid = defineKeyBindingState.uid
  await Command.execute('Viewlet.executeViewletCommand', defineKeyBindingUid, 'handleKeyDown', '9', true, true, false, false)
  await expect(defineKeyBindingInput).toHaveValue('Ctrl+Alt+9')
  await Command.execute('Viewlet.executeViewletCommand', defineKeyBindingUid, 'handleKeyDown', 'Enter', false, false, false, false)

  // assert
  await expect(defineKeyBindingWidget).toBeHidden()
  await Main.closeAllEditors()
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.handleClickClose')
  const rows = Locator('.TableBody .TableRow')
  await expect(rows).toHaveCount(1)
  const changedKeyBindingCell = Locator('.TableBody .TableRow[aria-rowindex="2"] .TableCell').nth(2)
  const changedSourceCell = Locator('.TableBody .TableRow[aria-rowindex="2"] .TableCell').nth(4)
  await expect(changedKeyBindingCell).toHaveText('Ctrl+Alt+9')
  await expect(changedSourceCell).toHaveText('User')

  // act
  await KeyBindingsEditor.focusFirst()
  await KeyBindingsEditor.resetKeyBinding()
  await Main.closeAllEditors()
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.handleClickClose')

  // assert
  await expect(changedKeyBindingCell).toHaveText('Escape')
  await expect(changedSourceCell).toHaveText('System')
}
