import type { RenameState } from '../RenameState/RenameState.ts'
import type { RenderCommand } from '../RenderCommand/RenderCommand.ts'
import { getEventListeners } from '../GetEventListeners/GetEventListeners.ts'
import * as RenderMethod from '../RenderMethod/RenderMethod.ts'

export const renderEventListeners = (state: RenameState): RenderCommand => {
  const { uid } = state
  const eventListeners = getEventListeners()
  return [RenderMethod.SetEventListeners, uid, eventListeners]
}
