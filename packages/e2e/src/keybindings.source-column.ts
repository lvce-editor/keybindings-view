import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.source-column'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  // act
  await KeyBindingsEditor.open()

  // assert
  const sourceHeader = Locator('.TableHead .TableCell').nth(4)
  await expect(sourceHeader).toHaveText('Source')

  const firstSourceCell = Locator('.TableBody .TableRow[aria-rowindex="2"] .TableCell').nth(4)
  await expect(firstSourceCell).toHaveText('System')
}
