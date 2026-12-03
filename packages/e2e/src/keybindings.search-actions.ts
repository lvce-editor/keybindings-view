import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.search-actions'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()

  const actions = Locator('.KeyBindingsSearchButtons .SearchFieldButton')
  await expect(actions).toHaveCount(3)
}
