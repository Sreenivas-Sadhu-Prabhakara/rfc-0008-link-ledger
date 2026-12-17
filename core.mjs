export function createLedger() {
  return {links: [], events: ['Model reset: link 0 stays reserved for control.']};
}

function linkId(id) {
  if (!Number.isInteger(id) || id < 1 || id > 31) throw new RangeError('Choose a whole link number from 1 to 31; link 0 is reserved.');
}

function record(state, links, message) {
  return {links: links.sort((a, b) => a.id - b.id), events: [...state.events, message].slice(-60)};
}

export function requestLink(state, {id = null, kind = 'tty', parent = null, localConsent = false, remoteConsent = false} = {}) {
  if (!['tty', 'file'].includes(kind)) throw new RangeError('Choose TTY-like or file.');
  if (id === null) {
    id = Array.from({length: 31}, (_, i) => i + 1).find(n => !state.links.some(link => link.id === n));
    if (id === undefined) throw new RangeError('All 31 user links are reserved. Release or reject one first.');
  }
  linkId(id);
  if (state.links.some(link => link.id === id)) throw new RangeError(`Link ${id} is already reserved; no request was changed.`);
  if (kind === 'file') {
    linkId(parent);
    if (!state.links.some(link => link.id === parent && link.kind === 'tty' && link.status === 'active')) {
      throw new RangeError('A file link needs an active TTY-like parent.');
    }
    if (localConsent !== true || remoteConsent !== true) throw new RangeError('Both host user programs must consent to a file link.');
  } else parent = null;
  const link = {id, kind, parent, status: 'pending'};
  return record(state, [...state.links, link], `Request via control link 0: reserve ${kind === 'tty' ? 'TTY-like' : 'file'} link ${id}${parent ? ` beside TTY ${parent}` : ''}.`);
}

export function acceptLink(state, id) {
  linkId(id);
  const target = state.links.find(link => link.id === id);
  if (!target || target.status !== 'pending') throw new RangeError('Select a pending request to accept.');
  return record(state, state.links.map(link => link.id === id ? {...link, status: 'active'} : link),
    `Acceptance via control link 0: link ${id} is active in both directions.`);
}

export function rejectLink(state, id) {
  linkId(id);
  if (!state.links.some(link => link.id === id && link.status === 'pending')) throw new RangeError('Select a pending request to reject.');
  return record(state, state.links.filter(link => link.id !== id), `Rejected pending link ${id}; its slot is free.`);
}

export function releaseLink(state, id) {
  linkId(id);
  if (!state.links.some(link => link.id === id)) throw new RangeError('Select an existing reservation to release.');
  const removed = state.links.filter(link => link.id === id || link.parent === id).map(link => link.id);
  return record(state, state.links.filter(link => !removed.includes(link.id)),
    `Released link${removed.length > 1 ? 's' : ''} ${removed.join(', ')}.${removed.length > 1 ? ' Attached file links released by model policy.' : ''}`);
}

export function capacity(state) {
  return {free: 31 - state.links.length, pending: state.links.filter(link => link.status === 'pending').length,
    active: state.links.filter(link => link.status === 'active').length};
}

export function exampleLedger() {
  let state = acceptLink(requestLink(createLedger(), {id: 25}), 25);
  state = requestLink(state, {id: 26, kind: 'file', parent: 25, localConsent: true, remoteConsent: true});
  return state;
}
