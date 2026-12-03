import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.clear-then-refilter'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.focus')

  await KeyBindingsEditor.clearInput()

  const input = Locator('.KeyBindingsSearchInputBox')
  // eslint-disable-next-line @typescript-eslint/no-deprecated -- This test checks live filtering while the user types.
  await input.type('About.handleClickClose')
  await KeyBindingsEditor.handleInput('About.handleClickClose')
  await expect(input).toHaveValue('About.handleClickClose')
  const tableRow = Locator('.TableBody .TableRow')
  await expect(tableRow).toHaveCount(1)
  const tableCell = Locator('.TableBody .TableRow').nth(0).locator('.TableCell').nth(1)
  await expect(tableCell).toHaveText('About.handleClickClose')
}
