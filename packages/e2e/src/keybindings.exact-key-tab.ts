import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.exact-key-tab'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('"Tab"')

  const tableCell = Locator('.TableBody .TableRow').nth(0).locator('.TableCell').nth(1)
  await expect(tableCell).toHaveText('About.focusNext')
  const tableCell2 = Locator('.TableBody .TableRow').nth(0).locator('.TableCell').nth(2)
  await expect(tableCell2).toHaveText('Tab')
}
