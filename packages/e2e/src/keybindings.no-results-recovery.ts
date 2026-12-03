import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.no-results-recovery'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('no-command-can-match-this-value')
  const tableRow = Locator('.TableBody .TableRow')
  await expect(tableRow).toHaveCount(0)

  await KeyBindingsEditor.handleInput('About.focusNext')

  const tableRow2 = Locator('.TableBody .TableRow')
  await expect(tableRow2).toHaveCount(1)
  const tableCell = Locator('.TableBody .TableRow').nth(0).locator('.TableCell').nth(1)
  await expect(tableCell).toHaveText('About.focusNext')
  const noMatchingKeyBindingsFoundMessage = Locator('.NoMatchingKeyBindingsFoundMessage')
  await expect(noMatchingKeyBindingsFoundMessage).toHaveCount(0)
}
