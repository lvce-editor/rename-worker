import type { RenameState } from '../RenameState/RenameState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import * as WhenExpression from '../WhenExpression/WhenExpression.ts'

export const renderFocusContext = (oldState: RenameState, newState: RenameState): RenderCommand => {
  return [/* method */ 'Viewlet.setFocusContext', WhenExpression.FocusEditorRename]
}
