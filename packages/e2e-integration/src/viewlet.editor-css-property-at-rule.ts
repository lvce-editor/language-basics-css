export const name = 'viewlet.editor-css-property-at-rule'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/property.css`
  await FileSystem.writeFile(
    filePath,
    `@property --rotate-angle {
  syntax: '<angle>';
  inherits: false;
}
`,
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(
    Locator('.Token.VariableName', { hasText: '--rotate-angle' }),
  ).toHaveText('--rotate-angle')
  await expect(
    Locator('.Token.CssPropertyName', { hasText: 'syntax' }),
  ).toHaveText('syntax')
  await expect(Locator('.Token.String', { hasText: '<angle>' })).toHaveText(
    '<angle>',
  )
  await expect(
    Locator('.Token.CssPropertyName', { hasText: 'inherits' }),
  ).toHaveText('inherits')
}
