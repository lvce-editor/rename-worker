import { test, expect } from '@jest/globals'
import * as ApplyRender from '../src/parts/ApplyRender/ApplyRender.js'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as DiffType from '../src/parts/DiffType/DiffType.js'

const makeRenameState = (uid: number): ReturnType<typeof createDefaultState> => ({ ...createDefaultState(), parentUid: 0, uid, version: 1 })

test('applyRender returns empty array for empty diffResult', () => {
  const oldState = makeRenameState(1)
  const newState = makeRenameState(2)
  const diffResult: number[] = []
  const result = ApplyRender.applyRender(oldState, newState, diffResult)
  expect(result).toStrictEqual([])
})

test('applyRender returns array with one command for single diffResult', () => {
  const oldState = makeRenameState(1)
  const newState = makeRenameState(2)
  const diffResult = [DiffType.RenderContent]
  const result = ApplyRender.applyRender(oldState, newState, diffResult)
  expect(Array.isArray(result)).toBe(true)
  expect(result).toHaveLength(1)
})

test('applyRender returns array with multiple commands for multiple diffResult', () => {
  const oldState = makeRenameState(1)
  const newState = makeRenameState(2)
  const diffResult = [DiffType.RenderContent, DiffType.RenderBounds]
  const result = ApplyRender.applyRender(oldState, newState, diffResult)
  expect(Array.isArray(result)).toBe(true)
  expect(result).toHaveLength(2)
})

test('applyRender throws for unknown diff type', () => {
  const oldState = makeRenameState(1)
  const newState = makeRenameState(2)
  const diffResult = [999]
  expect(() => ApplyRender.applyRender(oldState, newState, diffResult)).toThrow('unknown renderer')
})
