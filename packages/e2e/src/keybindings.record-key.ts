import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.record-key'

export const test: Test = async ({ Command, expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.startRecordingKeys()

  await Command.execute('KeyBindings.handleKeyDown', false, false, false, 'x')

  const input = Locator('.KeyBindingsSearchInputBox')
  await expect(input).toHaveValue('X')
  const targetLocator = Locator('[name="RecordKeys"]')
  await expect(targetLocator).toHaveAttribute('aria-checked', 'true')
}
