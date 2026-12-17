import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.editor-rename-undo'

// Requires the integrated editor undo history to record extension-provided workspace edits.
export const skip = 1

export const test: Test = async ({ Command, Editor, Extension, FileSystem, Main }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/sample.rename-provider')
  await Extension.addWebExtension(extensionUri)
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/file.rename-provider`,
    `let x = 1
`,
  )
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright has no typed Workspace.setUri
  await Command.execute('Workspace.setUri', tmpDir)
  await Main.openUri(`${tmpDir}/file.rename-provider`)
  await Editor.setCursor(0, 4)
  await Editor.rename2('y')

  // act
  await Editor.undo()

  // assert
  await Editor.shouldHaveText(`let x = 1
`)
}
