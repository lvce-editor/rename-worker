import * as EditOrigin from '../EditOrigin/EditOrigin.ts'
import * as TextDocument from '../TextDocument/TextDocument.ts'

interface RenameChange {
  readonly deleted: string
  readonly end: TextDocument.Position
  readonly inserted: readonly (string | undefined)[]
  readonly origin: string
  readonly start: TextDocument.Position
}

interface RenameEdits {
  readonly edits?: readonly { readonly deleted: number; readonly offset: number }[]
  readonly inserted?: string
}

export const getRenameChanges = (editor: TextDocument.LineDocument, result: RenameEdits | null | undefined): readonly RenameChange[] => {
  if (!result?.edits) {
    return []
  }
  const changes: RenameChange[] = []
  for (const edit of result.edits) {
    const position = TextDocument.positionAt(editor, edit.offset)
    const start = position
    const end = {
      ...position,
      columnIndex: start.columnIndex + edit.deleted,
    }
    const selection = { end, start }
    changes.push({
      deleted: TextDocument.getSelectionText(editor, selection),
      end,
      inserted: [result.inserted],
      origin: EditOrigin.Rename,
      start,
    })
  }
  return changes
}
