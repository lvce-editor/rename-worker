import type { RenameState } from '../RenameState/RenameState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as RenderMethod from '../RenderMethod/RenderMethod.ts'

export const renderUid = (oldState: RenameState, newState: RenameState): RenderCommand => {
  const { parentUid, uid } = newState
  return [RenderMethod.SetUid, uid, parentUid]
}
