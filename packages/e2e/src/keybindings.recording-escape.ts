import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.recording-escape'

export const test: Test = async ({ Command, expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.startRecordingKeys()

  await Command.execute('KeyBindings.handleKeyDown', false, false, false, 'Escape')

  const button = Locator('[name="RecordKeys"]')
  await expect(button).toHaveAttribute('aria-checked', 'false')
  const inputBadge = Locator('.InputBadge')
  await expect(inputBadge).toHaveCount(0)
}
