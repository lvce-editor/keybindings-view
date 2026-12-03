import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.focus-input-after-selection'

export const test: Test = async ({ Command, expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.focus')
  await Command.execute('KeyBindings.handleClickIndex', 1, false)

  const table = Locator('.Table')
  await expect(table).toBeFocused()
  await Command.execute('KeyBindings.focusInput')

  const keyBindingsSearchInputBox = Locator('.KeyBindingsSearchInputBox')
  await expect(keyBindingsSearchInputBox).toBeFocused()
}
