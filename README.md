# Smart Word Navigation

A lightweight VS Code extension that stops `Ctrl+Left` and `Ctrl+Right` (and `Ctrl+Shift+Left`/`Right` selection) at bracket boundaries (`()[]{}`) instead of jumping past parentheses when adjacent to punctuation.

## Download

Get the latest `.vsix` package from the **[v1.0.0 Release](https://github.com/make-stuff-easy/Smart-Word-Navigation/releases/tag/v1.0.0)** (or [Latest Release](https://github.com/make-stuff-easy/Smart-Word-Navigation/releases/latest)).

### Install from Release

1. Download `smart-word-nav-1.0.0.vsix` from the [v1.0.0 Release](https://github.com/make-stuff-easy/Smart-Word-Navigation/releases/tag/v1.0.0).
2. Install it in VS Code:
   ```bash
   code --install-extension smart-word-nav-1.0.0.vsix
   ```
   Or open the Command Palette (`Ctrl+Shift+P`) → **Extensions: Install from VSIX...** and select the downloaded file.
3. Reload VS Code if prompted.

## Keybindings & Commands

Active when `editorTextFocus` is set (editor only — does not affect terminal, search inputs, or command palette):

| Keybinding | Command ID | Title |
| --- | --- | --- |
| `Ctrl+Left` | `smartWordNav.cursorWordLeft` | Smart Cursor Word Left |
| `Ctrl+Right` | `smartWordNav.cursorWordRight` | Smart Cursor Word Right |
| `Ctrl+Shift+Left` | `smartWordNav.cursorWordLeftSelect` | Smart Cursor Word Left Select |
| `Ctrl+Shift+Right` | `smartWordNav.cursorWordRightSelect` | Smart Cursor Word Right Select |

## Why

VS Code's built-in word classifier groups all characters in `editor.wordSeparators` into a single punctuation class. In code like `bool matches(...)`, `(`, `.`, and `)` are treated as one contiguous separator run, so `Ctrl+Left` and `Ctrl+Right` jump before `(` and after `)` instead of stopping at the start and end of `...`.

This extension treats brackets (`(`, `)`, `[`, `]`, `{`, `}`) as individual 1-character stops while preserving normal VS Code word navigation for dotted identifiers like `obj.member.method()`.

## Test

```bash
npm test
```
