import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.filter-focus-next-exact'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.focusNext')

  const tableRow = Locator('.TableBody .TableRow')
  await expect(tableRow).toHaveCount(1)
  const tableCell = Locator('.TableBody .TableRow').nth(0).locator('.TableCell').nth(1)
  await expect(tableCell).toHaveText('About.focusNext')
}
