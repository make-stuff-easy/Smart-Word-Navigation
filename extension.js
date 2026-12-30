'use strict';

const vscode = require('vscode');
const { buildSeparatorSet, moveLeftOnLine, moveRightOnLine } = require('./wordNav');

function moveCursors(direction, select) {
  const editor = vscode.window.activeTextEditor;
  if (!editor) return;

  const doc = editor.document;
  const separators = vscode.workspace
    .getConfiguration('editor', doc.uri)
    .get('wordSeparators');
  const sepSet = buildSeparatorSet(separators);

  const newSelections = editor.selections.map((sel) => {
    const active = sel.active;
    let newPos;

    if (direction === 'left') {
      if (active.character === 0) {
        if (active.line > 0) {
          const prevLine = active.line - 1;
          newPos = new vscode.Position(prevLine, doc.lineAt(prevLine).text.length);
        } else {
          newPos = active;
        }
      } else {
        const lineText = doc.lineAt(active.line).text;
        const newCol = moveLeftOnLine(lineText, active.character, sepSet);
        newPos = new vscode.Position(active.line, newCol);
      }
    } else {
      const lineText = doc.lineAt(active.line).text;
      if (active.character >= lineText.length) {
        if (active.line < doc.lineCount - 1) {
          newPos = new vscode.Position(active.line + 1, 0);
        } else {
          newPos = active;
        }
      } else {
        const newCol = moveRightOnLine(lineText, active.character, sepSet);
        newPos = new vscode.Position(active.line, newCol);
      }
    }

    const anchor = select ? sel.anchor : newPos;
    return new vscode.Selection(anchor, newPos);
  });

  editor.selections = newSelections;
  const primary = newSelections[0];
  if (primary) {
    editor.revealRange(new vscode.Range(primary.active, primary.active));
  }
}

function activate(context) {
  context.subscriptions.push(
    vscode.commands.registerCommand('smartWordNav.cursorWordLeft', () => moveCursors('left', false)),
    vscode.commands.registerCommand('smartWordNav.cursorWordRight', () => moveCursors('right', false)),
    vscode.commands.registerCommand('smartWordNav.cursorWordLeftSelect', () => moveCursors('left', true)),
    vscode.commands.registerCommand('smartWordNav.cursorWordRightSelect', () => moveCursors('right', true))
  );
}

function deactivate() {}

module.exports = { activate, deactivate };
