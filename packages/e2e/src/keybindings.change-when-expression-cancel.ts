import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.change-when-expression-cancel'

// The fixture still needs to edit a when expression, cancel, and check that the original value remains.
export const skip = 1

export const test: Test = async ({ expect, KeyBindingsEditor, Locator }) => {
  // arrange
  await KeyBindingsEditor.open()
  await KeyBindingsEditor.handleInput('About.focus')
  await KeyBindingsEditor.focusFirst()

  // act
  // await KeyBindingsEditor.changeWhenExpression()

  const keyBindingsView = Locator('.Viewlet.KeyBindings')
  await expect(keyBindingsView).toBeVisible()
}
