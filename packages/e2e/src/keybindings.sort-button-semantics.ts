import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.sort-button-semantics'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()

  const button = Locator('[name="SortByPrecdence"]')
  await expect(button).toHaveAttribute('role', 'checkbox')
  await expect(button).toHaveAttribute('aria-checked', 'false')
  await expect(button).toHaveAttribute('title', 'Sort By Precedence')
}
