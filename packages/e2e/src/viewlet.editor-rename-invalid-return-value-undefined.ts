import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.editor-rename-invalid-return-value-undefined'

export const test: Test = async ({ Command, Editor, expect, Extension, FileSystem, Locator, Main }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/sample.rename-provider-invalid-return-value-undefined')
  await Extension.addWebExtension(extensionUri)
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/file.rename-invalid-return-value-undefined`,
    `let x = 1
`,
  )
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright has no typed Workspace.setUri
  await Command.execute('Workspace.setUri', tmpDir)
  await Main.openUri(`${tmpDir}/file.rename-invalid-return-value-undefined`)
  await Editor.setCursor(0, 4)

  // act
  await Editor.rename2('y')

  // assert
  const viewlet = Locator('.Viewlet.EditorRename', { hasText: `TypeError: Cannot read properties of null (reading 'edits')` })
  await expect(viewlet).toBeVisible()
  await expect(viewlet).toHaveText(`TypeError: Cannot read properties of null (reading 'edits')`)
}
