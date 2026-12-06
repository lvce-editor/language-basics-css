export const name = 'viewlet.editor-css-nested-rules'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/nested.css`
  await FileSystem.writeFile(
    filePath,
    `.chat-widget {
  .inline-edits-view-indicator {
    display: flex;
  }
  > .monaco-list {
    padding: 0;
  }
  margin: 0;
}
`,
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(
    Locator('.Token.CssSelectorClass', {
      hasText: '.inline-edits-view-indicator',
    }),
  ).toHaveText('.inline-edits-view-indicator')
  await expect(
    Locator('.Token.CssSelectorClass', { hasText: '.monaco-list' }),
  ).toHaveText('.monaco-list')
  await expect(
    Locator('.Token.CssPropertyName', { hasText: 'display' }),
  ).toHaveText('display')
  await expect(
    Locator('.Token.CssPropertyName', { hasText: 'margin' }),
  ).toHaveText('margin')
  await expect(Locator('.Token.Unknown')).toHaveCount(0)
}
