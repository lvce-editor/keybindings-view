import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as KeyBindingsInitial from '../src/parts/KeyBindingsInitial/KeyBindingsInitial.ts'

test('getKeyBindings', async () => {
  const mockKeyBindings = [
    {
      command: 'test.command',
      key: 'A',
      when: 'editorFocus',
    },
  ]
  using mockRpc = RendererWorker.registerMockRpc({
    'KeyBindingsInitial.getKeyBindings'() {
      return mockKeyBindings
    },
  })
  const result = await KeyBindingsInitial.getKeyBindings()
  expect(result).toStrictEqual(mockKeyBindings)
  expect(mockRpc.invocations).toStrictEqual([['KeyBindingsInitial.getKeyBindings']])
})

test('getKeyBindings - error handling', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'KeyBindingsInitial.getKeyBindings'() {
      return Promise.reject(new Error('Failed to get key bindings'))
    },
  })
  await expect(KeyBindingsInitial.getKeyBindings()).rejects.toThrow('Failed to get key bindings')
  expect(mockRpc.invocations).toStrictEqual([['KeyBindingsInitial.getKeyBindings']])
})
