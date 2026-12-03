import type { RenameState } from '../RenameState/RenameState.ts'
import * as ApplyWorkspaceEdit from '../ApplyWorkspaceEdit/ApplyWorkspaceEdit.ts'
import { close } from '../Close/Close.ts'
import * as ExtensionManagementRename from '../ExtensionManagementRename/ExtensionManagementRename.ts'
import * as GetOffsetAtCursor from '../GetOffsetAtCursor/GetOffsetAtCursor.ts'
import * as Logger from '../Logger/Logger.ts'

export const accept = async (state: RenameState): Promise<RenameState> => {
  const { applicationId, editorLanguageId, newValue, parentUid } = state
  const offset = await GetOffsetAtCursor.getOffsetAtCursor(parentUid)
  try {
    const result = await ExtensionManagementRename.executeRenameProvider(parentUid, editorLanguageId, offset, newValue, applicationId)
    await ApplyWorkspaceEdit.applyWorkspaceEdit(parentUid, result!.edits)
    return close(state)
  } catch (error) {
    await Logger.error(error)
    return {
      ...state,
      errorMessage: String(error),
    }
  }
}
