import { VError } from '@lvce-editor/verror'
import * as EditorWorker from '../EditorWorker/EditorWorker.ts'
import * as ExtensionManagementWorker from '../ExtensionManagementWorker/ExtensionManagementWorker.ts'

interface RenameProviderResult {
  readonly canRename?: boolean
  readonly edits: readonly { readonly edits: readonly unknown[]; readonly uri: string }[]
}

const validateResult = (renameResult: unknown): string => {
  if (renameResult === null || renameResult === undefined) {
    return ''
  }
  if (typeof renameResult !== 'object') {
    return 'rename result must be of type object'
  }
  if (!('canRename' in renameResult) || typeof renameResult.canRename !== 'boolean') {
    return `renameResult.canRename must be of type boolean`
  }
  if (!('edits' in renameResult) || !Array.isArray(renameResult.edits)) {
    return `renameResult.edits must be of type array`
  }
  for (const item of renameResult.edits) {
    if (!item) {
      return `renameResult item must be defined`
    }
    if (typeof item !== 'object') {
      return `renameResult item must be of type object`
    }
    if (typeof item.uri !== 'string') {
      return `renameResult item uri must be of type string`
    }
    if (!Array.isArray(item.edits)) {
      return `renameResult item edits must be of type array`
    }
  }
  return ''
}

export const executeRenameProvider = async (
  editorUid: number,
  editorLanguageId: string,
  offset: number,
  newName: string,
  applicationId?: string,
): Promise<RenameProviderResult | null> => {
  const [text, uri] = await Promise.all([EditorWorker.invoke('Editor.getText', editorUid), EditorWorker.invoke('Editor.getUri', editorUid)])
  const textDocument = {
    documentId: editorUid,
    languageId: editorLanguageId,
    text,
    uri,
  }
  try {
    const args = ['rename', 'provideRename', textDocument, offset, newName] as const
    const result =
      applicationId === undefined
        ? await ExtensionManagementWorker.invoke('Extensions.executeLanguageProvider', ...args)
        : await ExtensionManagementWorker.invoke('Extensions.invokeForApplication', applicationId, 'Extensions.executeLanguageProvider', ...args)
    if (!result.found) {
      return { edits: [] }
    }
    const renameResult = result.result ?? null
    const validationError = validateResult(renameResult)
    if (validationError) {
      throw new Error(`invalid rename result: ${validationError}`)
    }
    return renameResult as RenameProviderResult | null
  } catch (error) {
    throw new VError(error, 'Failed to execute rename provider')
  }
}
