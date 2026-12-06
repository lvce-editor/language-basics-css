export const name = 'viewlet.editor-css-keyframes-name'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/keyframes.css`
  await FileSystem.writeFile(
    filePath,
    `@keyframes fadeOutBackground {
  from {
    opacity: 1;
  }
}
`,
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(
    Locator('.Token.CssAtRule', { hasText: '@keyframes' }),
  ).toHaveText('@keyframes')
  await expect(
    Locator('.Token.VariableName', { hasText: 'fadeOutBackground' }),
  ).toHaveText('fadeOutBackground')
  await expect(Locator('.Token.CssSelector', { hasText: 'from' })).toHaveText(
    'from',
  )
}
