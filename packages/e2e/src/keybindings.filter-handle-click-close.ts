import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.filter-handle-click-close'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.handleClickClose')

  const tableRow = Locator('.TableBody .TableRow')
  await expect(tableRow).toHaveCount(1)
  const tableCell = Locator('.TableBody .TableRow').nth(0).locator('.TableCell').nth(1)
  await expect(tableCell).toHaveText('About.handleClickClose')
  const tableCell2 = Locator('.TableBody .TableRow').nth(0).locator('.TableCell').nth(2)
  await expect(tableCell2).toHaveText('Escape')
}
