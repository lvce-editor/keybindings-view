import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.search-input-name'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()

  const input = Locator('.KeyBindingsSearchInputBox')
  await expect(input).toHaveAttribute('name', 'keybindings-filter')
}
