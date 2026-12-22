import { test, expect } from '@jest/globals'
import type { RenameState } from '../src/parts/RenameState/RenameState.ts'
import * as Diff from '../src/parts/Diff/Diff.js'
import * as DiffType from '../src/parts/DiffType/DiffType.js'

const makeRenameState = (overrides: Partial<RenameState> = {}): RenameState => ({
  editorLanguageId: '',
  errorMessage: '',
  focused: false,
  focusedIndex: 0,
  height: 0,
  inputSource: 0,
  newValue: '',
  oldValue: '',
  parentUid: 0,
  selectionEnd: 0,
  selectionStart: 0,
  uid: 1,
  version: 1,
  width: 0,
  x: 0,
  y: 0,
  ...overrides,
})

test('diff returns empty array when states are identical', () => {
  const state = makeRenameState()
  const result = Diff.diff(state, state)
  expect(result).toStrictEqual([])
})

test('diff returns numbers when states have different content', () => {
  const oldState = makeRenameState({ newValue: 'old', oldValue: 'old' })
  const newState = makeRenameState({ newValue: 'new', oldValue: 'new' })
  const result = Diff.diff(oldState, newState)
  expect(Array.isArray(result)).toBe(true)
  expect(result.length).toBeGreaterThan(0)
})

test('diff returns numbers when states have different bounds', () => {
  const oldState = makeRenameState({ height: 50, width: 100, x: 0, y: 0 })
  const newState = makeRenameState({ height: 100, width: 200, x: 10, y: 20 })
  const result = Diff.diff(oldState, newState)
  expect(Array.isArray(result)).toBe(true)
  expect(result.length).toBeGreaterThan(0)
})

test('diff returns numbers when states have different focus', () => {
  const oldState = makeRenameState({ focused: false, focusedIndex: 0 })
  const newState = makeRenameState({ focused: true, focusedIndex: 1 })
  const result = Diff.diff(oldState, newState)
  expect(Array.isArray(result)).toBe(true)
  expect(result.length).toBeGreaterThan(0)
})

test('diff returns numbers when states have different selection', () => {
  const oldState = makeRenameState({ selectionEnd: 0, selectionStart: 0 })
  const newState = makeRenameState({ selectionEnd: 10, selectionStart: 5 })
  const result = Diff.diff(oldState, newState)
  expect(Array.isArray(result)).toBe(true)
  expect(result.length).toBeGreaterThan(0)
})

test('diff renders event listeners before initial content', () => {
  const oldState = makeRenameState({ version: 0 })
  const newState = makeRenameState({ version: 1 })

  const result = Diff.diff(oldState, newState)

  expect(result.indexOf(DiffType.RenderEventListeners)).toBeLessThan(result.indexOf(DiffType.RenderContent))
  expect(result.indexOf(DiffType.RenderContent)).toBeLessThan(result.indexOf(DiffType.RenderUid))
})
