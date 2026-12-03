import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.header-row-index'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()

  const headerRow = Locator('.TableHead .TableRow')
  await expect(headerRow).toHaveAttribute('aria-rowindex', '1')
}
