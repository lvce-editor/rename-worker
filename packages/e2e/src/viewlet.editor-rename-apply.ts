import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.editor-rename-apply'

export const test: Test = async ({ Editor, Extension, FileSystem, Main, Workspace }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/sample.rename-provider')
  await using _extension = await Extension.addWebExtension(extensionUri)
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/file.rename-provider`,
    `let x = 1
`,
  )
  await Workspace.setUri(tmpDir)
  await Main.openUri(`${tmpDir}/file.rename-provider`)
  await Editor.setCursor(0, 4)

  // act
  await Editor.rename2('y')

  // assert
  await Editor.shouldHaveText(`let y = 1
`)
}
