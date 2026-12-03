import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.focus-input-command'

export const test: Test = async ({ Command, expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()

  await Command.execute('KeyBindings.focusInput')

  const input = Locator('.KeyBindingsSearchInputBox')
  await expect(input).toBeFocused()
}
