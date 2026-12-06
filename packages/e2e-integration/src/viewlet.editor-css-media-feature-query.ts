export const name = 'viewlet.editor-css-media-feature-query'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/media.css`
  await FileSystem.writeFile(
    filePath,
    `@media (prefers-color-scheme: light) and (max-width: 600px) {
  .monaco-workbench {
    color: red;
  }
}
`,
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(
    Locator('.Token.CssPropertyName', { hasText: 'prefers-color-scheme' }),
  ).toHaveText('prefers-color-scheme')
  await expect(
    Locator('.Token.CssPropertyValue', { hasText: 'light' }),
  ).toHaveText('light')
  await expect(
    Locator('.Token.KeywordOperator', { hasText: 'and' }),
  ).toHaveText('and')
  await expect(
    Locator('.Token.CssSelectorClass', { hasText: '.monaco-workbench' }),
  ).toHaveText('.monaco-workbench')
}
