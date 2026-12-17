import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.editor-rename-apply-invalid-document-uri'

// This scenario expects the legacy workspace-edit error from the integrated editor for an invalid document URI.
export const skip = 1

export const test: Test = async ({ Command, Editor, expect, Extension, FileSystem, Locator, Main }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/sample.rename-provider-apply-invalid-document-uri')
  await Extension.addWebExtension(extensionUri)
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/file.rename-apply-invalid-document-uri`,
    `let x = 1
`,
  )
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright has no typed Workspace.setUri
  await Command.execute('Workspace.setUri', tmpDir)
  await Main.openUri(`${tmpDir}/file.rename-apply-invalid-document-uri`)
  await Editor.setCursor(0, 4)

  // act
  await Editor.rename2('y')

  // assert
  const viewlet = Locator('.Viewlet.EditorRename', { hasText: `TypeError: Cannot read properties of null (reading 'offset')` })
  await expect(viewlet).toBeVisible()
  await expect(viewlet).toHaveText(`TypeError: Cannot read properties of null (reading 'offset')`)
}
