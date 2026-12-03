// Claude Wrapped: helpers shared by the Claude Code scanner and the claude.ai chat export reader.

export const GAP_CAP_MS = 10 * 60 * 1000; // idle gaps longer than this do not count as active time

// Use-case "genres", scored from the first prompts of each session or chat (or a chat's title and summary).
// English words match whole; German stems match as word starts ("automatisier" finds "automatisieren"),
// and long, unmistakable stems also inside compounds ("Länderpreise", "Kostenrechnung").
const genre = (en, de = [], inner = []) => new RegExp(
  `(?<![\\p{L}\\p{N}])(?:${en.join('|')})(?![\\p{L}\\p{N}])` + (de.length ? `|(?<![\\p{L}\\p{N}])(?:${de.join('|')})` : '') + (inner.length ? `|(?:${inner.join('|')})` : ''), 'giu');
export const CATEGORIES = [
  ['Building apps & sites', genre(['build', 'app', 'apps', 'website', 'site', 'landing page', 'component', 'frontend', 'front-end', 'react', 'next\\.?js', 'ui', 'page', 'feature', 'implement', 'dashboard', 'game', 'prototype', 'mvp', 'extension', 'plugin', 'html', 'css'],
    ['bau', 'erstell', 'programmier', 'webseite', 'homepage', 'seite', 'anwendung', 'entwickl', 'implementier', 'funktion'], ['dashboard', 'webseite', 'programmier']),],
  ['Fixing bugs', genre(['bug', 'bugs', 'error', 'errors', 'fix', 'fixing', 'broken', 'crash', 'crashing', 'failing', 'fails', "doesn'?t work", 'not working', 'issue', 'traceback', 'exception', 'stack trace', 'debug'],
    ['fehler', 'funktioniert nicht', 'geht nicht', 'kaputt', 'absturz', 'stürzt', 'behebe', 'reparier', 'problem']),],
  ['Automation & agents', genre(['automate', 'automation', 'workflow', 'n8n', 'zapier', 'make\\.com', 'agent', 'agents', 'cron', 'schedule', 'scheduled', 'webhook', 'integration', 'mcp', 'connector', 'pipeline', 'bot', 'scrape', 'scraper'],
    ['automatisier', 'automatisch', 'agent', 'skript', 'zeitplan', 'connector', 'konnektor'], ['automatisier', 'trainer']),],
  ['Writing & content', genre(['write', 'writing', 'rewrite', 'script', 'post', 'linkedin', 'email', 'e-mail', 'copy', 'blog', 'article', 'caption', 'newsletter', 'youtube', 'outline', 'tweet', 'thread', 'hook', 'title', 'description', 'proposal', 'letter', 'cover letter', 'essay', 'translate'],
    ['schreib', 'formulier', 'text', 'brief', 'anschreiben', 'bewerbung', 'aufsatz', 'artikel', 'übersetz', 'zusammenfass', 'mail', 'nachricht', 'beitrag'], ['anschreiben', 'bewerbungs']),],
  ['Data & analysis', genre(['data', 'analy[sz]e', 'analysis', 'csv', 'spreadsheet', 'sheet', 'excel', 'chart', 'report', 'metrics', 'sql', 'database', 'numbers', 'stats', 'forecast', 'calculate', 'calculation'],
    ['daten', 'tabelle', 'auswert', 'analys', 'statistik', 'berechn', 'rechne', 'kalkul', 'diagramm', 'prognose', 'schätz', 'ranking'], ['rechnung', 'schätzung', 'ranking', 'statistik']),],
  ['Research & learning', genre(['research', 'explain', 'what is', 'how does', 'how do', 'learn', 'compare', 'summari[sz]e', 'understand', 'teach', 'why does', 'find out', 'study', 'exam', 'lecture', 'homework', 'math', 'course', 'university'],
    ['erklär', 'was ist', 'wie funktioniert', 'warum', 'lern', 'versteh', 'vergleich', 'unterschied', 'recherch', 'studi', 'uni(?![\\p{L}])', 'universität', 'klausur', 'prüfung', 'vorlesung', 'übung', 'tutorium', 'mathe', 'hausaufgab', 'semester', 'moodle'], ['studien', 'klausur', 'vorlesung', 'tutorium']),],
  ['Design & media', genre(['design', 'logo', 'thumbnail', 'image', 'images', 'video', 'animation', 'animate', 'color', 'font', 'style', 'brand', 'branding', 'figma', 'render', 'photo', 'music', 'picture'],
    ['gestalt', 'bild', 'foto', 'farbe', 'schrift', 'video', 'musik', 'grafik']),],
  ['DevOps & setup', genre(['deploy', 'deployment', 'install', 'setup', 'set up', 'config', 'configure', 'server', 'docker', 'git', 'github', 'vercel', 'netlify', 'env', 'ssh', 'vps', 'aws', 'domain', 'dns', 'ci', 'raspberry', 'pi', 'linux'],
    ['installier', 'einricht', 'konfigur', 'server', 'einstellung']),],
  ['Refactoring & cleanup', genre(['refactor', 'clean ?up', 'organi[sz]e', 'rename', 'simplify', 'restructure', 'reorgani[sz]e', 'migrate', 'migration', 'tidy'],
    ['aufräum', 'umbau', 'vereinfach', 'umbenenn', 'organisier', 'sortier']),],
  ['Testing & review', genre(['test', 'tests', 'testing', 'review', 'audit', 'verify', 'check', 'qa', 'lint', 'coverage', 'feedback'],
    ['prüf', 'teste', 'überprüf', 'kontroll', 'korrigier', 'bewert']),],
  ['Everyday & advice', genre(['buy', 'buying', 'car', 'cars', 'trip', 'travel', 'recipe', 'cook', 'health', 'recommend', 'recommendation', 'price', 'prices', 'cost', 'money', 'gift', 'apartment', 'job', 'salary', 'insurance', 'plan', 'advice', 'should i', 'gaming', 'steam'],
    ['kauf', 'autos?(?![\\p{L}])', 'e-auto', 'reise', 'urlaub', 'rezept', 'koch', 'gesund', 'empfehl', 'preis', 'kosten', 'geld', 'geschenk', 'wohnung', 'versicherung', 'gehalt', 'job', 'werkstudent', 'tipp', 'rat(?![\\p{L}])', 'ratschlag', 'soll ich', 'spiel', 'handy', 'vertrag'], ['preis', 'kosten', 'währung', 'versicherung', 'angebot']),],
];

export function categorize(text) {
  if (!text) return 'Everything else';
  const t = text.toLowerCase();
  let cat = null, best = 0;
  for (const [name, re] of CATEGORIES) { re.lastIndex = 0; const m = t.match(re); if (m && m.length > best) { best = m.length; cat = name; } }
  return cat || 'Everything else';
}

export const pad = n => (n < 10 ? '0' + n : '' + n);
export const dayKey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const inc = (o, k, n = 1) => { o[k] = (o[k] || 0) + n; };

export function wordCount(s) {
  let n = 0, inWord = false;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    const ws = c === 32 || c === 10 || c === 9 || c === 13;
    if (!ws && !inWord) { n++; inWord = true; } else if (ws) inWord = false;
  }
  return n;
}

export function newAgg() {
  return {
    files: 0, bytes: 0, subagentFiles: 0,
    models: {},               // model -> { msgs, input, output, cacheRead, cacheWrite }
    tools: {}, skills: {}, slash: {}, mcp: {}, agentTypes: {}, langs: {},
    hours: new Array(24).fill(0), weekdays: new Array(7).fill(0),
    days: {},                 // YYYY-MM-DD -> { prompts, msgs, minutes, tokens, sessions }
    sessions: [],
    prompts: 0, promptWords: 0, slashPrompts: 0,
    please: 0, thanks: 0, sorry: 0, swears: 0, pushback: 0, allCaps: 0, questions: 0, wow: 0,
    interrupts: 0, absolutelyRight: 0, greatQuestion: 0, claudeWords: 0, assistantTurns: 0,
    gitCommits: 0, gitPushes: 0, webSearches: 0, webFetches: 0, subagentsSpawned: 0, todoUpdates: 0,
    linesWritten: 0, filesTouched: 0,
    entrypoints: {}, versions: {},
    firstPrompt: null, longestPrompt: null,
  };
}

// Counts one human prompt into the aggregate: words, the receipts, questions, and ALL CAPS.
// Returns the prompt's word count.
export function scorePrompt(A, prompt) {
  const words = wordCount(prompt);
  A.promptWords += words;
  const low = prompt.toLowerCase();
  // English and German, whole words only (umlauts count as letters)
  const has = (...w) => new RegExp(`(?<![\\p{L}])(?:${w.join('|')})(?![\\p{L}])`, 'u').test(low);
  if (has('please', 'pls', 'plz', 'bitte', 'bitteschön')) A.please++;
  if (has('thank you', 'thanks', 'thx', 'ty', 'appreciate it', 'danke', 'dankeschön', 'vielen dank', 'merci')) A.thanks++;
  if (has('sorry', 'my bad', 'apologies', 'entschuldigung', 'sry', 'mein fehler')) A.sorry++;
  if (has('wtf', 'wth', 'ffs', 'fuck\\p{L}*', 'shit\\p{L}*', 'damn\\p{L}*', 'goddamn', 'ugh+', 'bruh', 'scheiße', 'scheisse', 'verdammt', 'mist', 'kacke')) A.swears++;
  if (has("that'?s wrong", 'still (?:not|broken|doesn\'?t|isn\'?t)', 'not what i (?:asked|wanted)', "doesn'?t work", 'try again', 'you broke', 'nope',
    'das ist falsch', 'stimmt nicht', 'funktioniert (?:immer )?noch nicht', 'geht (?:immer )?noch nicht', 'nochmal', 'falsch')) A.pushback++;
  if (has('wow', 'amazing', 'incredible', 'perfect', 'beautiful', 'love it', 'nailed it', 'awesome', 'insane', 'krass', 'genial', 'perfekt', 'mega', 'wahnsinn', 'hammer')) A.wow++;
  if (prompt.includes('?')) A.questions++;
  const letters = prompt.replace(/[^\p{L}]/gu, '');
  if (letters.length >= 12 && letters.replace(/[^\p{Lu}]/gu, '').length / letters.length > 0.75) A.allCaps++;
  return words;
}

// Counts one Claude reply's text: words and the catchphrases.
export function scoreReply(A, text) {
  A.claudeWords += wordCount(text);
  if (/absolutely right/i.test(text)) A.absolutelyRight++;
  if (/great question/i.test(text)) A.greatQuestion++;
}
