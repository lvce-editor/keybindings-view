import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.filtered-row-indexes'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.focus')

  const tableRow = Locator('.TableBody .TableRow').nth(0)
  await expect(tableRow).toHaveAttribute('aria-rowindex', '2')
  const tableRow2 = Locator('.TableBody .TableRow').nth(1)
  await expect(tableRow2).toHaveAttribute('aria-rowindex', '3')
}
