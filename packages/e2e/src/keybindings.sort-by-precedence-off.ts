import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.sort-by-precedence-off'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.sortByPrecedence()

  await KeyBindingsEditor.sortByPrecedence()

  const button = Locator('[name="SortByPrecdence"]')
  await expect(button).toHaveAttribute('aria-checked', 'false')
  await expect(button).toHaveClass('SearchFieldButton')
}
