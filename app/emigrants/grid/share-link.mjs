// The picks of the DialKit panels in the page's address, so a link opens what its sender sees (22 Dec 2026), as on /promotions.
// Only what is not the default is written: /emigrants?section4=open. The defaults live here; VersionPanel.jsx takes them from here.
// A link with any pick in it is the whole truth. Without one, the tab keeps what was last picked in it.
export const FIRST = { page: { navigation: 'ours' }, transfers: { transfers: false }, range: { look: 'object' }, steps: { steps: 'monzo' }, calculator: { ground: 'white' } };
export const IDS = { page: 'emigrants-page', transfers: 'emigrants-transfers', range: 'emigrants-range', steps: 'emigrants-steps-ground-2', calculator: 'emigrants-calculator-ground' };

// The sections go by their number in the address: section3=on, section4=open
const NAMES = { navigation: 'navigation', transfers: 'section3', look: 'section4', steps: 'section5', ground: 'section6' };
const KNOWN = { navigation: ['ours', 'line', 'plate', 'strip', 'pills'], look: ['app', 'transfers', 'five', 'open', 'mix', 'photos', 'object'], steps: ['white', 'block', 'monzo'], ground: ['white', 'card', 'flat'] };
// What the older designs wrote there (?design=variant-3): such a link still opens the page, and these leave the address
const OLD = ['design', 'titles', 'corners', 'overhang', 'lines', 'steps', 'loans', 'tabs', 'fields'];
const isGone = (key, value) => Boolean(KNOWN[key] && value != null && !KNOWN[key].includes(value));

const read = panel => JSON.parse(sessionStorage.getItem(`dialkit:${IDS[panel]}`));
const save = (panel, saved) => sessionStorage.setItem(`dialkit:${IDS[panel]}`, JSON.stringify(saved));

function change(edit) {
  const url = new URL(location.href);
  edit(url.searchParams);
  if (url.href !== location.href) history.replaceState(null, '', url);
}

// Before the panels start: puts the link's picks where DialKit looks for the saved ones. Saved versions stay.
// A removed look, in an old link or saved in the tab, becomes the default.
export function readLink() {
  const query = new URLSearchParams(location.search);
  const linked = [...OLD, ...Object.values(NAMES)].some(name => query.has(name));
  for (const [panel, first] of Object.entries(FIRST)) try {
    const saved = read(panel), [[key, value]] = Object.entries(first), asked = query.get(NAMES[key]);
    if (linked) {
      const values = { [key]: asked === null || isGone(key, asked) ? value : typeof value === 'boolean' ? asked === 'on' : asked };
      if (saved?.values?.[key] !== values[key]) save(panel, { version: 1, values, baseValues: values, presets: saved?.presets ?? [], activePresetId: null });
    } else if (isGone(key, saved?.values?.[key])) save(panel, { ...saved, values: { [key]: value } });
  } catch { /* storage is off or broken: the page opens on its defaults */ }
}

export const writeLink = (panel, values) => change(query => {
  for (const name of OLD) query.delete(name);
  for (const [key, first] of Object.entries(FIRST[panel])) {
    if (values[key] === first) query.delete(NAMES[key]);
    else query.set(NAMES[key], typeof first === 'boolean' ? 'on' : values[key]);
  }
});
