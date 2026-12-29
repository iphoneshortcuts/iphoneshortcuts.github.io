// Action button options and ranking. No DOM access.
export const TASKS = {
  silent: 'Switch between ring and silent', focus: 'Turn a Focus on or off', photo: 'Take a photo or video', light: 'Use the flashlight',
  record: 'Record a voice memo', remind: 'Add a reminder', note: 'Save a quick note', send: 'Send someone my location', route: 'Get directions to one place',
  call: 'Call one person', play: 'Play music', song: 'Find out what song is playing', translate: 'Translate', magnify: 'Read small print',
  timer: 'Set a timer', scan: 'Scan a code', docs: 'Scan paper documents', home: 'Control a light or scene', identify: 'Look up what is in front of me',
  parked: 'Remember where I parked', app: 'Open one app', access: 'Use an accessibility feature',
};
const pick = (name, ...more) => ['Open Settings, then Action Button.', `Swipe to ${name}.`, ...more];
const control = (name) => pick('Controls', `Tap Choose a Control, then search for ${name}.`);
const assign = (name) => ['Open Settings, then Action Button. Swipe to Shortcut.', `Tap the button below it and choose "${name}".`];
const create = 'In the Shortcuts app, create a new shortcut.';
const recipe = (name, ...steps) => [create, ...steps, `Name it "${name}".`, ...assign(name)];

// taps: estimated touches needed after pressing the button. look: needs your eyes on the screen.
export const OPTIONS = [
  { id: 'silent', kind: 'built-in', title: 'Silent Mode', tasks: ['silent'], taps: 0, look: false, steps: pick('Silent Mode') },
  { id: 'focus', kind: 'built-in', title: 'Focus', tasks: ['focus', 'silent'], partial: ['silent'], taps: 0, look: false, steps: pick('Focus', 'Tap the menu below it and choose the Focus you want.') },
  { id: 'camera', kind: 'built-in', title: 'Camera', tasks: ['photo'], taps: 1, look: true, steps: pick('Camera', 'Tap the menu below it and choose a mode.') },
  { id: 'light', kind: 'built-in', title: 'Flashlight', tasks: ['light'], taps: 0, look: false, steps: pick('Flashlight') },
  { id: 'memo', kind: 'built-in', title: 'Voice Memo', tasks: ['record', 'note'], partial: ['note'], taps: 0, look: false, steps: pick('Voice Memo') },
  { id: 'music', kind: 'built-in', title: 'Recognize Music', tasks: ['song'], taps: 0, look: true, steps: pick('Recognize Music') },
  { id: 'translate', kind: 'built-in', title: 'Translate', tasks: ['translate'], taps: 1, look: true, steps: pick('Translate') },
  { id: 'magnifier', kind: 'built-in', title: 'Magnifier', tasks: ['magnify'], taps: 0, look: true, steps: pick('Magnifier') },
  { id: 'visual', kind: 'built-in', title: 'Visual Intelligence', tasks: ['identify', 'scan'], partial: ['scan'], taps: 1, look: true, intelligence: true, steps: pick('Visual Intelligence') },
  { id: 'access', kind: 'built-in', title: 'Accessibility', tasks: ['access', 'magnify'], partial: ['magnify'], taps: 0, look: true, steps: pick('Accessibility', 'Tap the button below it and choose a feature. The button does nothing until you do.') },
  { id: 'timer', kind: 'built-in', title: 'Timer control', tasks: ['timer'], taps: 2, look: true, steps: control('Timer') },
  { id: 'scan', kind: 'built-in', title: 'Scan Code control', tasks: ['scan'], taps: 0, look: true, steps: control('Scan Code') },
  { id: 'quicknote', kind: 'built-in', title: 'Quick Note control', tasks: ['note'], taps: 2, look: true, steps: control('Quick Note') },
  { id: 'homecontrol', kind: 'built-in', title: 'Home control', tasks: ['home'], taps: 1, look: true, steps: control('Home') },
  { id: 'openapp', kind: 'built-in', title: 'Open an app', tasks: ['app'], taps: 1, look: true, steps: pick('Shortcut', 'Tap the button below it, then choose Open App and pick the app.') },
  { id: 'remind', kind: 'shortcut', title: 'Speak a reminder', tasks: ['remind', 'note'], partial: ['note'], taps: 0, look: false, steps: recipe('Speak a reminder', 'Add Dictate Text.', 'Add the Add New Reminder action and use Dictated Text as the reminder.') },
  { id: 'note', kind: 'shortcut', title: 'Speak a note', tasks: ['note'], taps: 0, look: false, steps: recipe('Speak a note', 'Add Dictate Text.', 'Add Create Note and use Dictated Text as the body.') },
  { id: 'send', kind: 'shortcut', title: 'Send my location', tasks: ['send'], taps: 0, look: false, steps: recipe('Send my location', 'Add Get Current Location.', 'Add Send Message. Use Current Location as the message and choose one contact.', 'If Send Message shows a Show When Run option, turn it off to skip the review screen. Test it on yourself first.') },
  { id: 'route', kind: 'shortcut', title: 'Directions to one place', tasks: ['route'], taps: 1, look: true, steps: recipe('Directions', 'Add Show Directions and enter the destination.', 'Choose how you travel.') },
  { id: 'call', kind: 'shortcut', title: 'Call one person', tasks: ['call'], taps: 0, look: false, steps: recipe('Call one person', 'Add Call and choose the contact.', 'Do not use an emergency number.') },
  { id: 'play', kind: 'shortcut', title: 'Play a playlist', tasks: ['play'], taps: 0, look: false, steps: recipe('Play a playlist', 'Search the actions for "play music" and add it.', 'Choose a playlist.') },
  { id: 'scene', kind: 'shortcut', title: 'Switch a light or scene', tasks: ['home'], taps: 0, look: false, steps: recipe('Lights', 'Search the actions for "accessory or scene" and add the Home action.', 'Choose the accessory or scene.') },
  { id: 'parked', kind: 'shortcut', title: 'Save where I parked', tasks: ['parked'], taps: 0, look: false, steps: recipe('Save where I parked', 'Add Get Current Location.', 'Add Create Note and use Current Location as the body.') },
  { id: 'photosend', kind: 'shortcut', title: 'Take a photo and save it to an album', tasks: ['photo'], taps: 1, look: true, steps: recipe('Photo to album', 'Add Take Photo.', 'Add Save to Photo Album and choose an album.') },
  { id: 'docs', kind: 'shortcut', title: 'Scan a document', tasks: ['docs'], taps: 2, look: true, note: 'Apple lists the Scan Documents action from iOS 18.5.', steps: recipe('Scan a document', 'Search the actions for "Scan Documents" and add it.') },
];

function menu(tasks) {
  return { id: 'menu', kind: 'shortcut', title: 'A menu of your jobs', tasks, taps: 1, look: true, steps: recipe('My menu', 'Add Choose from Menu.', `Add one choice for each job: ${tasks.map((t) => TASKS[t].toLowerCase()).join('; ')}.`, 'Under each choice, add the action for that job, or Run Shortcut or Open App.') };
}

/** Rank options for the answers. Returns [{option, score, reasons, warnings}], best first. */
export function rank({ tasks = [], top = '', oneHand = false, gloves = false, driving = false, shortcuts = true, intelligence = false } = {}) {
  const chosen = [...new Set(tasks)].filter((t) => Object.hasOwn(TASKS, t));
  if (!chosen.length) return [];
  const pool = OPTIONS.filter((o) => (shortcuts || o.kind === 'built-in') && (intelligence || !o.intelligence) && o.tasks.some((t) => chosen.includes(t)));
  if (shortcuts && chosen.length > 1) pool.push(menu(chosen));
  return pool.map((option) => {
    const reasons = [], warnings = [];
    const hit = option.tasks.filter((t) => chosen.includes(t)), partial = option.partial ?? [];
    let score;
    if (option.id === 'menu') { score = 7 + Math.min(chosen.length, 5); reasons.push(`Covers all ${chosen.length} jobs you picked with one button.`); }
    else {
      score = Math.max(...hit.map((t) => (partial.includes(t) ? 4 : 10) + (t === top && !partial.includes(t) ? 6 : 0)));
      const main = hit.find((t) => t === top) ?? hit[0];
      reasons.push(partial.includes(main) ? `Partly covers "${TASKS[main].toLowerCase()}".` : main === top ? 'Does the job you do most.' : `Does one of your jobs: ${TASKS[main].toLowerCase()}.`);
    }
    if (option.kind === 'built-in') { score += 1; reasons.push('Built in, so there is nothing to make.'); }
    if (option.taps === 0) reasons.push('Should need no screen taps after the press.');
    if (oneHand) score -= 2 * option.taps;
    if (gloves) { score -= 4 * option.taps; if (option.taps) warnings.push('You may need to take a glove off to tap the screen.'); }
    if (driving) {
      if (option.look || option.taps) { score -= 9; warnings.push('Needs your eyes or a tap. Use it only when parked.'); }
      else { score += 2; reasons.push('Does not need you to look at the screen.'); }
    }
    return { option, score, reasons, warnings };
  }).sort((a, b) => b.score - a.score || a.option.taps - b.option.taps || a.option.title.localeCompare(b.option.title));
}

export function planText(r) {
  return [r.option.title, '', ...r.reasons.map((x) => '- ' + x), ...r.warnings.map((x) => '- ' + x), ...(r.option.note ? ['- ' + r.option.note] : []), '', 'Steps (not yet confirmed on a device)', ...r.option.steps.map((s, i) => `${i + 1}. ${s}`)].join('\n');
}
