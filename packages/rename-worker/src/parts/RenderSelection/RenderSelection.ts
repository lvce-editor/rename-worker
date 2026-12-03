import type { RenameState } from '../RenameState/RenameState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as InputName from '../InputName/InputName.ts'

export const renderSelection = (oldState: RenameState, newState: RenameState): RenderCommand => {
  const { selectionEnd, selectionStart, uid } = newState
  return [/* method */ 'Viewlet.setSelectionByName', uid, InputName.Rename, selectionStart, selectionEnd]
}
