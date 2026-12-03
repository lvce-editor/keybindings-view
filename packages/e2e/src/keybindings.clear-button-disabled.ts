import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.clear-button-disabled'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()

  const button = Locator('[name="ClearSearchInput"]')
  await expect(button).toHaveClass('SearchFieldButtonDisabled')
  await expect(button).toHaveAttribute('title', 'Clear Search Input')
}
