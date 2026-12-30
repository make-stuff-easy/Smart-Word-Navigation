# Smart Word Navigation

A lightweight VS Code extension that stops `Ctrl+Left` and `Ctrl+Right` (and `Ctrl+Shift+Left`/`Right` selection) at bracket boundaries (`()[]{}`) instead of jumping past parentheses when adjacent to punctuation.

## Why

VS Code's built-in word classifier groups all characters in `editor.wordSeparators` into a single punctuation class. In code like `bool matches(...)`, `(`, `.`, and `)` are treated as one contiguous separator run, so `Ctrl+Left` and `Ctrl+Right` jump before `(` and after `)` instead of stopping at the start and end of `...`.

This extension treats brackets (`(`, `)`, `[`, `]`, `{`, `}`) as individual 1-character stops while preserving normal VS Code word navigation for dotted identifiers like `obj.member.method()`.

## Install locally

Copy this directory into your VS Code extensions folder and reload VS Code:

```bash
cp -r . ~/.vscode/extensions/make-stuff-easy.smart-word-nav-1.0.0
```

Then run **Developer: Reload Window** in VS Code.

## Test

```bash
npm test
```
