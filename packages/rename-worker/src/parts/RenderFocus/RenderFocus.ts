import type { RenameState } from '../RenameState/RenameState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'

export const renderFocus = (oldState: RenameState, newState: RenameState): RenderCommand => {
  const { uid } = newState
  return [/* method */ 'Viewlet.focusSelector', uid, '.RenameInputBox']
}
