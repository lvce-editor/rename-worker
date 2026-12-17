import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.editor-rename-apply-invalid-offset'

export const test: Test = async ({ Command, Editor, Extension, FileSystem, Main }) => {
  // arrange
  const extensionUri = import.meta.resolve('../fixtures/sample.rename-provider-apply-invalid-offset')
  await Extension.addWebExtension(extensionUri)
  const tmpDir = await FileSystem.getTmpDir()
  await FileSystem.writeFile(
    `${tmpDir}/file.rename-apply-invalid-offset`,
    `let x = 1
`,
  )
  // eslint-disable-next-line e2e/prefer-typed-api -- pinned @lvce-editor/test-with-playwright has no typed Workspace.setUri
  await Command.execute('Workspace.setUri', tmpDir)
  await Main.openUri(`${tmpDir}/file.rename-apply-invalid-offset`)
  await Editor.setCursor(0, 4)

  // act
  await Editor.rename2('y')

  // TODO maybe validate offset better
  // assert
  await Editor.shouldHaveText(`ylet x = 1
`)
}
