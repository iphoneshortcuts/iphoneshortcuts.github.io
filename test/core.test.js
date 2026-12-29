import test from 'node:test';
import assert from 'node:assert/strict';
import { TASKS, OPTIONS, rank, planText } from '../core.js';
const ids = (a) => rank(a).map((r) => r.option.id);

test('no answers or unknown answers give no suggestions', () => { assert.deepEqual(rank(), []); assert.deepEqual(rank({ tasks: ['toString', 'x'] }), []); });
test('every task has an option without shortcuts, or a shortcut that covers it', () => {
  for (const t of Object.keys(TASKS)) assert.ok(rank({ tasks: [t], intelligence: true }).length, t);
  assert.equal(new Set(OPTIONS.map((o) => o.id)).size, OPTIONS.length);
  for (const o of OPTIONS) { assert.ok(o.steps.length >= 2); for (const t of [...o.tasks, ...(o.partial ?? [])]) assert.ok(TASKS[t], t); }
});
test('the most frequent job ranks first', () => {
  assert.equal(ids({ tasks: ['light', 'silent'], top: 'silent' })[0], 'silent'); assert.equal(ids({ tasks: ['light', 'silent'], top: 'light' })[0], 'light');
});
test('built-in only removes shortcuts and the menu', () => {
  const r = rank({ tasks: ['remind', 'light', 'photo'], shortcuts: false }); assert.ok(r.length); assert.ok(r.every((x) => x.option.kind === 'built-in'));
  assert.deepEqual(rank({ tasks: ['call'], shortcuts: false }), []);
});
test('visual intelligence only appears when the phone supports it', () => {
  assert.deepEqual(ids({ tasks: ['identify'] }), []); assert.deepEqual(ids({ tasks: ['identify'], intelligence: true }), ['visual']);
});
test('gloves favor options with no taps', () => {
  assert.equal(ids({ tasks: ['home'], gloves: true })[0], 'scene'); const t = rank({ tasks: ['timer'], gloves: true })[0]; assert.match(t.warnings[0], /glove/);
});
test('driving pushes down and warns about anything needing the screen', () => {
  const r = rank({ tasks: ['photo', 'call'], top: 'photo', driving: true });
  assert.equal(r[0].option.id, 'call'); assert.ok(r.filter((x) => x.option.look || x.option.taps).every((x) => x.warnings.some((w) => /parked/.test(w))));
});
test('a menu is offered for several jobs and lists them', () => {
  const m = rank({ tasks: ['light', 'timer', 'call'] }).find((r) => r.option.id === 'menu'); assert.match(m.option.steps.join(' '), /use the flashlight; set a timer; call one person/);
  assert.ok(!ids({ tasks: ['light'] }).includes('menu'));
});
test('copied plan always carries the unconfirmed note', () => { for (const r of rank({ tasks: Object.keys(TASKS), intelligence: true })) assert.match(planText(r), /not yet confirmed on a device/); });
