import { test, expect } from '@jest/globals'
import * as TextDocument from '../src/parts/TextDocument/TextDocument.ts'

test('offsetAt should calculate correct offset for single line', () => {
  const textDocument = {
    lines: ['hello world'],
  }
  const result = TextDocument.offsetAt(textDocument, 0, 5)
  expect(result).toBe(5)
})

test('offsetAt should calculate correct offset for multi-line document', () => {
  const textDocument = {
    lines: ['hello', 'world', 'test'],
  }
  const result = TextDocument.offsetAt(textDocument, 1, 2)
  expect(result).toBe(8) // 5 (hello) + 1 (newline) + 2 (wo)
})

test('offsetAt should handle position beyond document length', () => {
  const textDocument = {
    lines: ['hello', 'world'],
  }
  const result = TextDocument.offsetAt(textDocument, 5, 10)
  expect(result).toBe(22) // 5 (hello) + 1 (newline) + 5 (world) + 1 (newline) + 10 (column)
})

test('offsetAt should handle empty document', () => {
  const textDocument = {
    lines: [],
  }
  const result = TextDocument.offsetAt(textDocument, 0, 5)
  expect(result).toBe(5)
})

test('offsetAt should handle position at end of line', () => {
  const textDocument = {
    lines: ['hello', 'world'],
  }
  const result = TextDocument.offsetAt(textDocument, 0, 5)
  expect(result).toBe(5)
})

test.each([
  { expected: { columnIndex: 5, rowIndex: 0 }, lines: ['hello world'], offset: 5 },
  { expected: { columnIndex: 2, rowIndex: 1 }, lines: ['hello', 'world', 'test'], offset: 8 },
  { expected: { columnIndex: 0, rowIndex: 1 }, lines: ['hello', 'world'], offset: 6 },
  { expected: { columnIndex: -8, rowIndex: 2 }, lines: ['hello', 'world'], offset: 20 },
  { expected: { columnIndex: -5, rowIndex: 0 }, lines: [], offset: 5 },
  { expected: { columnIndex: 0, rowIndex: 2 }, lines: ['hello', 'world'], offset: 12 },
  { expected: { columnIndex: 7, rowIndex: 0 }, lines: ['hello world', 'test example'], offset: 7 },
] as const)('positionAt maps offset $offset to $expected', ({ expected, lines, offset }) => {
  expect(TextDocument.positionAt({ lines }, offset)).toStrictEqual(expected)
})

test('getSelectionText: start.rowIndex out of bounds', () => {
  const textDocument = { lines: ['abc', 'def'] }
  const selection = { end: { columnIndex: 2, rowIndex: 5 }, start: { columnIndex: 1, rowIndex: 5 } }
  const result = TextDocument.getSelectionText(textDocument, selection)
  expect(result).toBe('')
})

test('getSelectionText: negative start.columnIndex', () => {
  const textDocument = { lines: ['abcdef'] }
  const selection = { end: { columnIndex: 3, rowIndex: 0 }, start: { columnIndex: -2, rowIndex: 0 } }
  const result = TextDocument.getSelectionText(textDocument, selection)
  expect(result).toBe('')
})

test('getSelectionText: negative end.columnIndex on last line', () => {
  const textDocument = { lines: ['abc', 'def', 'ghi'] }
  const selection = { end: { columnIndex: -2, rowIndex: 2 }, start: { columnIndex: 1, rowIndex: 1 } }
  const result = TextDocument.getSelectionText(textDocument, selection)
  expect(result).toBe('ef\n')
})

test('getSelectionText: end.columnIndex out of bounds on last line', () => {
  const textDocument = { lines: ['abc', 'def', 'ghi'] }
  const selection = { end: { columnIndex: 99, rowIndex: 2 }, start: { columnIndex: 1, rowIndex: 1 } }
  const result = TextDocument.getSelectionText(textDocument, selection)
  expect(result).toBe('ef\nghi')
})

test('getSelectionText: multi-line selection with end.rowIndex out of bounds', () => {
  const textDocument = { lines: ['abc', 'def'] }
  const selection = { end: { columnIndex: 2, rowIndex: 5 }, start: { columnIndex: 1, rowIndex: 0 } }
  const result = TextDocument.getSelectionText(textDocument, selection)
  expect(result).toBe('bc\ndef\n\n\n')
})
