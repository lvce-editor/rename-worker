import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.editor-rename-undo'

// Requires the integrated editor undo history to record extension-provided workspace edits.
export const skip = 1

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
  await Editor.rename2('y')

  // act
  await Editor.undo()

  // assert
  await Editor.shouldHaveText(`let x = 1
`)
}
