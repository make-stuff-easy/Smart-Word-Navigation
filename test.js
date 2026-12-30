'use strict';

const assert = require('assert');
const { buildSeparatorSet, moveLeftOnLine, moveRightOnLine } = require('./wordNav');

const sep = buildSeparatorSet();

function walkRight(line, start = 0) {
  const stops = [start];
  let col = start;
  while (col < line.length) {
    col = moveRightOnLine(line, col, sep);
    stops.push(col);
  }
  return stops.map((c) => line.slice(0, c) + '|' + line.slice(c));
}

function walkLeft(line, start = line.length) {
  const stops = [start];
  let col = start;
  while (col > 0) {
    col = moveLeftOnLine(line, col, sep);
    stops.push(col);
  }
  return stops.map((c) => line.slice(0, c) + '|' + line.slice(c));
}

const s1 = 'bool matches(...)';
assert.deepStrictEqual(walkRight(s1), [
  '|bool matches(...)',
  'bool| matches(...)',
  'bool matches|(...)',
  'bool matches(|...)',
  'bool matches(...|)',
  'bool matches(...)|',
]);
assert.deepStrictEqual(walkLeft(s1), [
  'bool matches(...)|',
  'bool matches(...|)',
  'bool matches(|...)',
  'bool matches|(...)',
  'bool |matches(...)',
  '|bool matches(...)',
]);
assert.strictEqual(moveLeftOnLine(s1, 14, sep), 13);
assert.strictEqual(moveRightOnLine(s1, 14, sep), 16);

const s2 = 'obj.member.method()';
assert.deepStrictEqual(walkRight(s2), [
  '|obj.member.method()',
  'obj|.member.method()',
  'obj.member|.method()',
  'obj.member.method|()',
  'obj.member.method(|)',
  'obj.member.method()|',
]);
assert.deepStrictEqual(walkLeft(s2), [
  'obj.member.method()|',
  'obj.member.method(|)',
  'obj.member.method|()',
  'obj.member.|method()',
  'obj.|member.method()',
  '|obj.member.method()',
]);

console.log('All Smart Word Navigation tests passed.');
