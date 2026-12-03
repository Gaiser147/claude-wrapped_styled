// Claude Wrapped: the words Claude writes for one person (copy.json).
// The numbers, rankings and personality type always come from the scan, so every Wrapped
// stays comparable. Copy only changes the sentences around them, and it is checked here.

// key -> [max characters, shown on the share card or video?]
export const COPY_SPEC = {
  'cover.sub': [110], 'intro.title': [60], 'intro.sub': [90],
  'first.note': [90], 'days.note': [90], 'quiz.right': [48], 'quiz.wrong': [48],
  'hours.note': [100], 'model.note': [90], 'projects.title': [56], 'skills.note': [72],
  'usecases.note': [96], 'clock.note': [80], 'bigday.note': [80],
  'receipts.title': [48],
  'receipts.absolutelyRight': [34], 'receipts.please': [34], 'receipts.interrupts': [34], 'receipts.thanks': [34],
  'receipts.pushback': [34], 'receipts.wow': [34], 'receipts.swears': [34], 'receipts.commits': [34],
  'receipts.subagents': [34], 'receipts.linesWritten': [34], 'receipts.allCaps': [34],
  'story.title': [56], 'story.body': [200], 'story.highlights': [44],
  'personaTease.title': [56],
  'persona.tagline': [64, true], 'persona.desc': [190],
};

const flatten = (o, pre = '', out = {}) => {
  for (const [k, v] of Object.entries(o || {})) {
    const key = pre ? `${pre}.${k}` : k;
    if (v && typeof v === 'object' && !Array.isArray(v)) flatten(v, key, out); else out[key] = v;
  }
  return out;
};
const clean = s => String(s).replace(/[\u0000-\u001f\u007f<>]/g, ' ').replace(/\s+/g, ' ').trim();

// Returns { copy, warnings }. Anything that breaks a rule is dropped, and the default text stays.
export function checkCopy(raw, data) {
  const warnings = [], copy = {};
  const flat = flatten(raw?.copy || raw);
  // Never on the share card or video: prompt text, project names, chat titles.
  const secrets = [
    ...(data.projects || []).map(p => p.name), data.longestSession?.project, data.chat?.longest?.name,
    data.firstPrompt?.project, data.firstPrompt?.text?.slice(0, 24),
  ].filter(x => typeof x === 'string' && x.trim().length >= 3).map(x => x.toLowerCase().trim());
  for (const [k, v] of Object.entries(flat)) {
    const spec = COPY_SPEC[k];
    if (!spec) { warnings.push(`${k}: not a copy key, ignored`); continue; }
    const [max, shared] = spec;
    if (k === 'story.highlights') {
      if (!Array.isArray(v)) { warnings.push(`${k}: needs a list of up to 3 short lines`); continue; }
      const list = v.map(clean).filter(Boolean);
      const bad = list.filter(x => x.length > max);
      if (bad.length) warnings.push(`${k}: ${bad.length} line(s) over ${max} characters, dropped`);
      copy[k] = list.filter(x => x.length <= max).slice(0, 3);
      continue;
    }
    if (typeof v !== 'string') { warnings.push(`${k}: needs text`); continue; }
    const s = clean(v);
    if (!s) continue;
    if (s.length > max) { warnings.push(`${k}: ${s.length} characters, the limit is ${max}. Kept the default`); continue; }
    if (shared && secrets.some(x => s.toLowerCase().includes(x))) { warnings.push(`${k}: shows up in the share video, so it can't name a project, chat or prompt. Kept the default`); continue; }
    copy[k] = s;
  }
  return { copy, warnings };
}
