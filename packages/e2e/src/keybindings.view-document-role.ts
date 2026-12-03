import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.view-document-role'

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()

  const view = Locator('.Viewlet.KeyBindings')
  await expect(view).toHaveAttribute('role', 'document')
}
