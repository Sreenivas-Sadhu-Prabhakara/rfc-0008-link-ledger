import test from 'node:test';
import assert from 'node:assert/strict';
import {createLedger, requestLink, acceptLink, rejectLink, releaseLink, capacity, exampleLedger} from '../core.mjs';

test('link zero is protected across every operation', () => {
  const state = createLedger(); assert.deepEqual(capacity(state), {free:31, pending:0, active:0});
  assert.throws(() => requestLink(state, {id:0}), /reserved/);
  for (const action of [acceptLink, rejectLink, releaseLink]) assert.throws(() => action(state, 0), /reserved/);
});
test('pending requests consume capacity before acceptance', () => {
  const original = createLedger(), pending = requestLink(original, {id:25}), active = acceptLink(pending, 25);
  assert.deepEqual(capacity(pending), {free:30,pending:1,active:0});
  assert.deepEqual(capacity(active), {free:30,pending:0,active:1});
  assert.equal(original.links.length, 0); assert.equal(pending.links[0].status, 'pending');
  assert.match(active.events.at(-1), /control link 0/);
});
test('duplicate requests cannot overwrite pending or active links', () => {
  const state = exampleLedger(), snapshot = structuredClone(state);
  assert.throws(() => requestLink(state, {id:25}), /already reserved/);
  assert.throws(() => requestLink(state, {id:26}), /already reserved/);
  assert.deepEqual(state, snapshot);
});
test('all 31 full-duplex user slots can fill without consuming control', () => {
  let state = createLedger();
  for (let i=1; i<=31; i++) state = requestLink(state);
  assert.deepEqual(state.links.map(link => link.id), Array.from({length:31},(_,i)=>i+1));
  assert.equal(capacity(state).free, 0); assert.throws(() => requestLink(state), /All 31/);
  state = rejectLink(state, 17); state = requestLink(state);
  assert.equal(state.links.find(link=>link.id===17).status, 'pending');
});
test('auto assignment uses smallest free ID as an explicit model policy', () => {
  const state = requestLink(requestLink(createLedger(), {id:2}));
  assert.deepEqual(state.links.map(link=>link.id), [1,2]);
});
test('file requests need an active TTY parent and two explicit consents', () => {
  const options = {id:4, kind:'file', parent:3, localConsent:true, remoteConsent:true};
  assert.throws(() => requestLink(createLedger(), options), /active TTY/);
  const pending = requestLink(createLedger(), {id:3});
  assert.throws(() => requestLink(pending, options), /active TTY/);
  const active = acceptLink(pending, 3);
  for (const override of [{localConsent:false}, {remoteConsent:false}, {localConsent:'true'}]) assert.throws(() => requestLink(active, {...options,...override}), /consent/);
  assert.equal(requestLink(active, options).links[1].parent, 3);
});
test('file links cannot parent another file link', () => {
  const state = acceptLink(exampleLedger(), 26);
  assert.throws(() => requestLink(state, {id:27,kind:'file',parent:26,localConsent:true,remoteConsent:true}), /active TTY/);
});
test('releasing a TTY frees its file entries but leaves other conversations intact', () => {
  let state = requestLink(exampleLedger(), {id:30}); state = releaseLink(state, 25);
  assert.deepEqual(state.links.map(link=>link.id), [30]); assert.equal(capacity(state).free, 30);
  assert.match(state.events.at(-1), /model policy/);
});
test('releasing only a file preserves its parent', () => {
  const state = releaseLink(exampleLedger(), 26);
  assert.deepEqual(state.links.map(link=>link.id), [25]); assert.equal(state.links[0].status, 'active');
});
test('only pending entries can be accepted or rejected', () => {
  const state = exampleLedger();
  assert.throws(() => acceptLink(state, 25), /pending/); assert.throws(() => rejectLink(state, 25), /pending/);
  assert.throws(() => acceptLink(state, 1), /pending/); assert.throws(() => releaseLink(state, 1), /existing/);
  assert.equal(rejectLink(state, 26).links.length, 1);
});
test('invalid IDs and kinds leave state unchanged', () => {
  const state = createLedger();
  for (const id of [-1,32,1.5,NaN,Infinity,'1']) assert.throws(() => requestLink(state,{id}), RangeError);
  assert.throws(() => requestLink(state,{kind:'control'}), RangeError);
  assert.equal(state.links.length, 0);
});
test('long sessions keep bounded history without leaking reservations', () => {
  let state = createLedger();
  for (let i=0;i<100;i++) state = releaseLink(acceptLink(requestLink(state,{id:1}),1),1);
  assert.equal(state.events.length, 60); assert.equal(capacity(state).free, 31); assert.equal(state.links.length, 0);
});
