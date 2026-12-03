import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.exact-key-shift-tab'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('"Shift + Tab"')

  const tableCell = Locator('.TableBody .TableRow').nth(0).locator('.TableCell').nth(1)
  await expect(tableCell).toHaveText('About.focusPrevious')
  const tableCell2 = Locator('.TableBody .TableRow').nth(0).locator('.TableCell').nth(2)
  await expect(tableCell2).toHaveText('Shift+Tab')
}
