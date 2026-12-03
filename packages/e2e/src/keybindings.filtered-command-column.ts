import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.filtered-command-column'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.focus')

  const tableCell = Locator('.TableBody .TableRow[aria-rowindex="2"] .TableCell').nth(1)
  await expect(tableCell).toHaveText('About.focusNext')
  const tableCell2 = Locator('.TableBody .TableRow[aria-rowindex="3"] .TableCell').nth(1)
  await expect(tableCell2).toHaveText('About.focusPrevious')
}
