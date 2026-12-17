import {createLedger, requestLink, acceptLink, rejectLink, releaseLink, capacity, exampleLedger} from './core.mjs';
const $ = id => document.getElementById(id);
let state = createLedger();
function options(id, links, empty) {
  const previous = $(id).value;
  $(id).replaceChildren(...(links.length ? links.map(link => {
    const option = document.createElement('option'); option.value = link.id;
    option.textContent = `${link.id} · ${link.kind === 'tty' ? 'TTY-like' : 'file'} · ${link.status}`; return option;
  }) : [Object.assign(document.createElement('option'), {value: '', textContent: empty})]));
  if (links.some(link => String(link.id) === previous)) $(id).value = previous;
}
function render() {
  const counts = capacity(state);
  for (const key of ['free', 'pending', 'active']) $(key).textContent = counts[key];
  $('status').textContent = state.events.at(-1);
  options('selected', state.links, 'No reservations');
  options('parent', state.links.filter(link => link.kind === 'tty' && link.status === 'active'), 'Accept a TTY-like link first');
  $('rows').replaceChildren(...state.links.map(link => {
    const tr = document.createElement('tr');
    for (const value of [link.id, link.kind === 'tty' ? 'TTY-like' : 'File', link.status, link.parent ?? '—']) {
      const td = document.createElement('td'); td.textContent = value; tr.append(td);
    }
    return tr;
  }));
  if (!state.links.length) {
    const tr = document.createElement('tr'), td = document.createElement('td'); td.colSpan = 4; td.textContent = 'No user links reserved.'; tr.append(td); $('rows').append(tr);
  }
  $('events').replaceChildren(...state.events.map(text => { const li = document.createElement('li'); li.textContent = text; return li; }));
}
function act(fn) {
  try { state = fn(); $('error').textContent = ''; render(); }
  catch (error) { $('error').textContent = error.message; }
}
$('kind').addEventListener('change', () => { $('file-fields').hidden = $('kind').value !== 'file'; });
$('request-form').addEventListener('submit', event => {
  event.preventDefault();
  act(() => {
    if ($('link-number').validity.badInput) throw new Error('Enter a whole link number, or leave it blank for automatic assignment.');
    return requestLink(state, {id: $('link-number').value.trim() ? Number($('link-number').value) : null,
      kind: $('kind').value, parent: Number($('parent').value),
      localConsent: $('local-consent').checked, remoteConsent: $('remote-consent').checked});
  });
});
for (const [id, action] of [['accept', acceptLink], ['reject', rejectLink], ['release', releaseLink]]) {
  $(id).addEventListener('click', () => act(() => {
    if (!$('selected').value) throw new Error('Reserve a link first.');
    return action(state, Number($('selected').value));
  }));
}
function resetControls() {
  $('kind').value = 'tty'; $('link-number').value = ''; $('file-fields').hidden = true;
  $('local-consent').checked = false; $('remote-consent').checked = false;
}
$('example').addEventListener('click', () => { resetControls(); act(exampleLedger); $('selected').value = '26'; });
$('reset').addEventListener('click', () => { resetControls(); act(createLedger); });
render();
