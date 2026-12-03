import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.edit-buttons'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.focus')

  const buttons = Locator('.TableBody .KeyBindingsEditButton')
  await expect(buttons).toHaveCount(2)
  const firstButton = buttons.nth(0)
  await expect(firstButton).toHaveAttribute('title', 'Edit')
}
