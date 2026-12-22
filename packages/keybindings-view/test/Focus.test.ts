import { expect, test } from '@jest/globals'
import { RendererWorker } from '@lvce-editor/rpc-registry'
import * as Focus from '../src/parts/Focus/Focus.ts'

test('setFocus - invokes Focus.setFocus with focus key', async () => {
  using mockRpc = RendererWorker.registerMockRpc({
    'Focus.setFocus'() {},
  })
  const focusKey = 39
  await Focus.setFocus(focusKey)
  expect(mockRpc.invocations).toStrictEqual([['Focus.setFocus', focusKey]])
})
