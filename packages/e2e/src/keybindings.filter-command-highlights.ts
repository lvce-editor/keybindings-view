import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.filter-command-highlights'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('about.next')

  const highlights = Locator('.TableBody .TableRow').nth(0).locator('.TableCell').nth(1).locator('.SearchHighlight')
  await expect(highlights).toHaveCount(2)
  const firstHighlight = highlights.nth(0)
  await expect(firstHighlight).toHaveText('About.')
  const selectedHighlight = highlights.nth(1)
  await expect(selectedHighlight).toHaveText('Next')
}
