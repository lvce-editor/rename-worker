import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.editor-rename-invalid-return-value-undefined'

export const test: Test = async ({ Editor, expect, Extension, FileSystem, Locator, Main, Workspace }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/sample.rename-provider-invalid-return-value-undefined')
  await using _extension = await Extension.addWebExtension(extensionUri)
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/file.rename-invalid-return-value-undefined`,
    `let x = 1
`,
  )
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/file.rename-invalid-return-value-undefined`)
  await Editor.setCursor(0, 4)

  // act
  await Editor.rename2('y')

  // assert
  const viewlet = Locator('.Viewlet.EditorRename', { hasText: `TypeError: Cannot read properties of null (reading 'edits')` })
  await expect(viewlet).toBeVisible()
  await expect(viewlet).toHaveText(`TypeError: Cannot read properties of null (reading 'edits')`)
}
