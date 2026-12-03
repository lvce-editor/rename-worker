import type { RenameState } from '../RenameState/RenameState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as InputName from '../InputName/InputName.ts'

export const renderValue = (oldState: RenameState, newState: RenameState): RenderCommand => {
  const { newValue, uid } = newState
  return [/* method */ 'Viewlet.setValueByName', uid, InputName.Rename, newValue]
}
