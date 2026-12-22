import { test, expect } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.js'
import { renderBounds } from '../src/parts/RenderBounds/RenderBounds.js'
import * as RenderMethod from '../src/parts/RenderMethod/RenderMethod.js'

test('renderBounds returns correct command', () => {
  const oldState = createDefaultState()
  const newState = {
    ...createDefaultState(),
    height: 400,
    uid: 123,
    width: 300,
    x: 100,
    y: 200,
  }

  const result = renderBounds(oldState, newState)

  expect(result).toStrictEqual([RenderMethod.SetBounds, 123, 100, 200, 300, 400])
})
