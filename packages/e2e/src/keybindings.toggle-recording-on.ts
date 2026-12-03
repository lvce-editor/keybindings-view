import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.toggle-recording-on'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()

  await KeyBindingsEditor.toggleRecordingKeys()

  const button = Locator('[name="RecordKeys"]')
  await expect(button).toHaveAttribute('aria-checked', 'true')
  const inputBadge = Locator('.InputBadge')
  await expect(inputBadge).toHaveText('Recording keys')
}
