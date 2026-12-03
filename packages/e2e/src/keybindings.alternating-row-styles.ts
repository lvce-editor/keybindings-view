import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.alternating-row-styles'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.focus')

  const tableRow = Locator('.TableBody .TableRow').nth(0)
  await expect(tableRow).toHaveClass('TableRowEven')
  const tableRow2 = Locator('.TableBody .TableRow').nth(1)
  await expect(tableRow2).toHaveClass('TableRowOdd')
}
