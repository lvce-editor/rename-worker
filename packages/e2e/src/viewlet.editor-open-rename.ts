import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'viewlet.editor-open-rename'

export const test: Test = async ({ Command, Editor, expect, Extension, FileSystem, Locator, Main }) => {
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
  await Editor.setCursor(0, 5)

  // act
  await Editor.openRename()

  // assert
  const renameWidget = Locator('.EditorRename')
  await expect(renameWidget).toBeVisible()
  await expect(renameWidget).toHaveCSS('top', '85px')
  await expect(renameWidget).toHaveCSS('left', '45px')
  const renameInput = Locator('.RenameInputWrapper > .RenameInputBox')
  await expect(renameInput).toBeVisible()
  await expect(renameInput).toBeFocused()
  await expect(renameInput).toHaveAttribute('autocomplete', 'off')
}
