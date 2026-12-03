import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.table-focusable'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()

  const table = Locator('.Table')
  await expect(table).toHaveAttribute('tabindex', '0')
}
