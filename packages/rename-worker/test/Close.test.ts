import { test, expect } from '@jest/globals'
import { EditorWorker } from '@lvce-editor/rpc-registry'
import { close } from '../src/parts/Close/Close.ts'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'

test('close', async () => {
  using mockRpc = EditorWorker.registerMockRpc({
    'Editor.closeWidget2': () => {
      return undefined
    },
  })

  const state = { ...createDefaultState(), parentUid: 1 }
  const result = await close(state)
  expect(mockRpc.invocations).toStrictEqual([['Editor.closeWidget2', 1, expect.any(Number), 'Rename', 0]])
  expect(result).toBe(state)
})
