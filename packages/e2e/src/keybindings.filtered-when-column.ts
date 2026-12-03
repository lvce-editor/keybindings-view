import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.filtered-when-column'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.focus')

  const tableCell = Locator('.TableBody .TableRow').nth(0).locator('.TableCell').nth(3)
  await expect(tableCell).toHaveText('FocusAbout')
  const tableCell2 = Locator('.TableBody .TableRow').nth(1).locator('.TableCell').nth(3)
  await expect(tableCell2).toHaveText('FocusAbout')
}
