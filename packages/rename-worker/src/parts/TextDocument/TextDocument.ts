import * as Assert from '../Assert/Assert.ts'

export interface LineDocument {
  readonly lines: readonly string[]
}

export interface Position {
  readonly columnIndex: number
  readonly rowIndex: number
}

export interface Selection {
  readonly end: Position
  readonly start: Position
}

export const offsetAt = (textDocument: LineDocument, positionRowIndex: number, positionColumnIndex: number): number => {
  Assert.object(textDocument)
  Assert.number(positionRowIndex)
  Assert.number(positionColumnIndex)
  let offset = 0
  let rowIndex = 0
  const { lines } = textDocument
  const max = Math.min(positionRowIndex, textDocument.lines.length)
  while (rowIndex < max) {
    offset += lines[rowIndex].length + 1
    rowIndex++
  }
  offset += positionColumnIndex
  return offset
}

export const positionAt = (textDocument: LineDocument, offset: number): Position => {
  const { lines } = textDocument
  let rowIndex = 0
  let currentOffset = 0

  while (rowIndex < lines.length && currentOffset < offset) {
    currentOffset += lines[rowIndex].length + 1
    rowIndex++
  }

  if (currentOffset > offset) {
    rowIndex--
    currentOffset -= lines[rowIndex].length + 1
    const columnIndex = offset - currentOffset
    return {
      columnIndex,
      rowIndex,
    }
  }
  return {
    columnIndex: currentOffset - offset,
    rowIndex,
  }
}

export const getSelectionText = (textDocument: LineDocument, selection: Selection): string => {
  const { lines } = textDocument
  const { end, start } = selection

  if (start.rowIndex === end.rowIndex) {
    // Same line selection
    const line = lines[start.rowIndex] || ''
    return line.slice(start.columnIndex, end.columnIndex)
  }
  // Multi-line selection
  let result = ''

  // First line
  const firstLine = lines[start.rowIndex] || ''
  result += firstLine.slice(Math.max(0, start.columnIndex))

  // Middle lines
  for (let i = start.rowIndex + 1; i < end.rowIndex; i++) {
    result += '\n' + (lines[i] || '')
  }

  // Last line
  if (end.rowIndex < lines.length) {
    const lastLine = lines[end.rowIndex] || ''
    result += '\n' + lastLine.slice(0, Math.max(0, end.columnIndex))
  }

  return result
}
