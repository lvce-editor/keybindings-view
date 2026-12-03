import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'keybindings.focus-outline-after-blur'

export const test: Test = async ({ Command, expect, KeyBindingsEditor, Locator }) => {
  await KeyBindingsEditor.open()

  const table = Locator('.Table')
  const wrapper = Locator('.TableWrapper')
  const input = Locator('.KeyBindingsSearchInputBox')

  await Command.execute('KeyBindings.focusIndex', -1)
  await Command.execute('KeyBindings.handleTableFocus')
  await expect(table).toBeFocused()
  await expect(wrapper).toHaveCSS('outline-style', 'solid')

  await Command.execute('KeyBindings.focusInput')
  await expect(input).toBeFocused()
  await expect(wrapper).toHaveCSS('outline-style', 'none')
}
