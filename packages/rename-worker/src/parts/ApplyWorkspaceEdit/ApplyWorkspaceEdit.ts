import * as EditorWorker from '../EditorWorker/EditorWorker.ts'

export const applyWorkspaceEdit = async (editorUid: number, changes: readonly unknown[]): Promise<void> => {
  await EditorWorker.invoke('Editor.applyWorkspaceEdit', editorUid, changes)
}
