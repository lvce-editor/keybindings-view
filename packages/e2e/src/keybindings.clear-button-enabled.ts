import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.clear-button-enabled'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.focus')

  const button = Locator('[name="ClearSearchInput"]')
  await expect(button).toHaveClass('SearchFieldButton')
}
