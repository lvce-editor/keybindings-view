import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.filtered-row-count-accessibility'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.focus')

  const table = Locator('.Table')
  await expect(table).toHaveAttribute('aria-rowcount', '2')
}
