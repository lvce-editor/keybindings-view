import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.select-second-row'

export const test: Test = async ({ Command, expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.focus')

  await Command.execute('KeyBindings.handleClickIndex', 1, false)

  const tableRow = Locator('.TableBody .TableRow').nth(1)
  await expect(tableRow).toHaveClass('TableRowSelected')
  const table = Locator('.Table')
  await expect(table).toBeFocused()
}
