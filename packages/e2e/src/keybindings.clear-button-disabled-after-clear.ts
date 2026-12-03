import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.clear-button-disabled-after-clear'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.focus')

  await KeyBindingsEditor.clearInput()

  const button = Locator('[name="ClearSearchInput"]')
  await expect(button).toHaveClass('SearchFieldButtonDisabled')
}
