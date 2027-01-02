import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.editor-rename-type-error'

export const test: Test = async ({ Editor, expect, Extension, FileSystem, Locator, Main, Workspace }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/sample.rename-provider-type-error')
  await using _extension = await Extension.addWebExtension(extensionUri)
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/file.rename-type-error`,
    `let x = 1
`,
  )
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/file.rename-type-error`)
  await Editor.setCursor(0, 4)

  // act
  await Editor.rename2('y')

  // assert
  const viewlet = Locator('.Viewlet.EditorRename', { hasText: `VError: Failed to execute rename provider: TypeError: x is not a function` })
  await expect(viewlet).toBeVisible()
  await expect(viewlet).toHaveText(`VError: Failed to execute rename provider: TypeError: x is not a function`)
}
