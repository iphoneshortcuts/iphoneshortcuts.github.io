import { TASKS, rank, planText } from './core.js';
const $ = (id) => document.getElementById(id);
const el = (t, text, cls) => { const e = document.createElement(t); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
const FLAGS = ['oneHand', 'gloves', 'driving', 'shortcuts', 'intelligence'], KEY = 'iphoneshortcuts';

$('tasks').append(...Object.entries(TASKS).map(([id, name]) => {
  const l = el('label'), i = el('input'); i.type = 'checkbox'; i.name = 'task'; i.value = id; l.append(i, ' ', el('span', name)); return l;
}));
const boxes = [...document.querySelectorAll('input[name=task]')];

function detail(r, level) {
  const why = el('ul', null, 'why');
  why.append(...r.reasons.map((x) => el('li', x)), ...r.warnings.map((x) => el('li', x, 'warn')));
  if (r.option.note) why.append(el('li', r.option.note));
  const s = el('div', null, 'steps'), ol = el('ol'), b = el('button', 'Copy steps');
  ol.append(...r.option.steps.map((x) => el('li', x)));
  b.type = 'button'; b.setAttribute('aria-label', `Copy steps for ${r.option.title}`);
  b.onclick = async () => { try { await navigator.clipboard.writeText(planText(r)); b.textContent = 'Copied'; } catch { b.textContent = 'Copy failed'; } setTimeout(() => { b.textContent = 'Copy steps'; }, 1600); };
  s.append(el(level, 'How to set it up'), el('p', 'Not yet confirmed on a device', 'unconfirmed'), ol, b);
  return [why, s];
}
function render() {
  const tasks = boxes.filter((b) => b.checked).map((b) => b.value), was = $('top').value;
  $('topbox').hidden = tasks.length < 2;
  $('top').replaceChildren(...tasks.map((t) => { const o = el('option', TASKS[t]); o.value = t; return o; }));
  if (tasks.includes(was)) $('top').value = was;
  const answers = { tasks, top: $('top').value, ...Object.fromEntries(FLAGS.map((f) => [f, $(f).checked])) };
  const found = rank(answers);
  $('best').replaceChildren(); $('rest').replaceChildren();
  if (!tasks.length) $('status').textContent = 'Pick at least one thing you do often. Ideas appear here.';
  else if (!found.length) $('status').textContent = tasks.includes('identify') && !answers.intelligence ? 'That needs Visual Intelligence, which needs Apple Intelligence. Tick that box if your iPhone has it.' : 'No built-in choice does that. Tick "I\'m happy to build a shortcut" to see more.';
  else {
    const [first, ...others] = found;
    $('status').textContent = ''; $('best').append(el('h3', first.option.title, 'pick'), ...detail(first, 'h4'));
    $('status').textContent = `${found.length} idea${found.length === 1 ? '' : 's'} for your answers`;
    if (others.length) $('rest').append(el('h3', 'Next best'), ...others.slice(0, 6).map((r) => { const d = el('details'); d.append(el('summary', r.option.title), ...detail(r, 'h4')); return d; }));
  }
  try { localStorage.setItem(KEY, JSON.stringify(answers)); } catch {}
}
function restore(a) { boxes.forEach((b) => { b.checked = a.tasks.includes(b.value); }); FLAGS.forEach((f) => { $(f).checked = !!a[f]; }); render(); if (a.tasks.includes(a.top)) { $('top').value = a.top; render(); } }
const START = { tasks: [], top: '', shortcuts: true };
$('form').addEventListener('change', render); $('form').addEventListener('submit', (e) => e.preventDefault());
$('reset').onclick = () => restore(START);
let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY)); } catch {}
restore(saved && Array.isArray(saved.tasks) ? saved : { ...START, tasks: ['light', 'remind'], top: 'remind' });
