import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.exact-key-no-highlights'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('"Shift + Tab"')

  const highlights = Locator('.TableBody .SearchHighlight')
  await expect(highlights).toHaveCount(0)
}
