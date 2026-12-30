'use strict';

const DEFAULT_SEPARATORS = "`~!@#$%^&*()-=+[{]}\\|;:'\",.<>/?";
const BRACKETS = new Set(['(', ')', '[', ']', '{', '}']);

function buildSeparatorSet(separators) {
  return new Set(typeof separators === 'string' ? separators : DEFAULT_SEPARATORS);
}

// 0 = Regular word char, 1 = Whitespace, 2 = Bracket (1-char token), 3 = Other punctuation
function classify(ch, sepSet) {
  if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') return 1;
  if (BRACKETS.has(ch)) return 2;
  if (sepSet.has(ch)) return 3;
  return 0;
}

function findPrevToken(line, col, sepSet) {
  let i = col - 1;
  while (i >= 0 && classify(line[i], sepSet) === 1) i--;
  if (i < 0) return null;

  const end = i + 1;
  const cls = classify(line[i], sepSet);
  if (cls === 2) {
    return { start: i, end, cls, prevCls: i > 0 ? classify(line[i - 1], sepSet) : 1 };
  }

  while (i > 0 && classify(line[i - 1], sepSet) === cls) i--;
  const start = i;
  const prevCls = start > 0 ? classify(line[start - 1], sepSet) : 1;
  return { start, end, cls, prevCls };
}

function findNextToken(line, col, sepSet) {
  let i = col;
  const len = line.length;
  while (i < len && classify(line[i], sepSet) === 1) i++;
  if (i >= len) return null;

  const start = i;
  const cls = classify(line[i], sepSet);
  if (cls === 2) {
    return { start, end: i + 1, cls, nextCls: i + 1 < len ? classify(line[i + 1], sepSet) : 1 };
  }

  while (i + 1 < len && classify(line[i + 1], sepSet) === cls) i++;
  const end = i + 1;
  const nextCls = end < len ? classify(line[end], sepSet) : 1;
  return { start, end, cls, nextCls };
}

function moveLeftOnLine(line, col, sepSet) {
  const tok = findPrevToken(line, col, sepSet);
  if (!tok) return 0;

  if (tok.cls === 3 && tok.end - tok.start === 1 && tok.prevCls === 0) {
    const prev = findPrevToken(line, tok.start, sepSet);
    if (prev) return prev.start;
  }
  return tok.start;
}

function moveRightOnLine(line, col, sepSet) {
  const tok = findNextToken(line, col, sepSet);
  if (!tok) return line.length;

  if (tok.cls === 3 && tok.end - tok.start === 1 && tok.nextCls === 0) {
    const next = findNextToken(line, tok.end, sepSet);
    if (next) return next.end;
  }
  return tok.end;
}

module.exports = {
  DEFAULT_SEPARATORS,
  buildSeparatorSet,
  moveLeftOnLine,
  moveRightOnLine,
};
