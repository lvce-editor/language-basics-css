# Application integration tests

These scenarios run this repository's CSS tokenizer inside a pinned, disposable LVCE checkout using the application's existing test runner.

Install the pinned application's dependencies and Chromium, then run:

```sh
node packages/e2e-integration/prepare.mjs /path/to/disposable/lvce-editor
cd /path/to/disposable/lvce-editor/packages/extension-host-worker-tests
npm run e2e:headless --
```

Preparation replaces the disposable application's scenarios and fixtures and overlays this repository's `src`, `extension.json` and `languageConfiguration.json`. See `config.json` for artifact destinations and `.github/workflows/integration.yml` for the pinned application commit.
