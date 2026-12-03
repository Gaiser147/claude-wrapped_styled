// Claude Wrapped: reads Claude app chats.
// Accepts chats.jsonl collected by Claude with its chat-history tools (one chat per line,
// see prompts/claude-app.md), a claude.ai data export (.zip, the unzipped folder, or
// conversations.json), or a chats.json in the export's shape.
// Read-only, and nothing leaves the computer.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { GAP_CAP_MS, categorize, dayKey, inc, newAgg, scorePrompt, scoreReply } from './common.mjs';

// ---------- minimal zip reader (stored and deflate entries, zip64 sizes) ----------
function readZip(file) {
  const buf = fs.readFileSync(file);
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--) if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error('not a zip file');
  let count = buf.readUInt16LE(eocd + 10), cdOff = buf.readUInt32LE(eocd + 16);
  const z64 = eocd - 20;
  if ((cdOff === 0xffffffff || count === 0xffff) && z64 >= 0 && buf.readUInt32LE(z64) === 0x07064b50) {
    const rec = Number(buf.readBigUInt64LE(z64 + 8));
    count = Number(buf.readBigUInt64LE(rec + 32)); cdOff = Number(buf.readBigUInt64LE(rec + 48));
  }
  const entries = new Map();
  for (let i = 0, p = cdOff; i < count && buf.readUInt32LE(p) === 0x02014b50; i++) {
    const method = buf.readUInt16LE(p + 10);
    let csize = buf.readUInt32LE(p + 20), usize = buf.readUInt32LE(p + 24);
    const nlen = buf.readUInt16LE(p + 28), xlen = buf.readUInt16LE(p + 30), clen = buf.readUInt16LE(p + 32);
    let loc = buf.readUInt32LE(p + 42);
    const name = buf.subarray(p + 46, p + 46 + nlen).toString('utf8');
    for (let x = p + 46 + nlen; x < p + 46 + nlen + xlen;) {
      const id = buf.readUInt16LE(x), sz = buf.readUInt16LE(x + 2); let q = x + 4;
      if (id === 1) {
        if (usize === 0xffffffff) { usize = Number(buf.readBigUInt64LE(q)); q += 8; }
        if (csize === 0xffffffff) { csize = Number(buf.readBigUInt64LE(q)); q += 8; }
        if (loc === 0xffffffff) { loc = Number(buf.readBigUInt64LE(q)); }
      }
      x += 4 + sz;
    }
    entries.set(name, { method, csize, loc });
    p += 46 + nlen + xlen + clen;
  }
  const read = name => {
    const e = entries.get(name); if (!e) return null;
    const start = e.loc + 30 + buf.readUInt16LE(e.loc + 26) + buf.readUInt16LE(e.loc + 28);
    const raw = buf.subarray(start, start + e.csize);
    if (e.method === 0) return raw;
    if (e.method === 8) return zlib.inflateRawSync(raw);
    throw new Error(`unsupported zip compression in ${name}`);
  };
  return { names: [...entries.keys()], read };
}

function findFile(dir, base, depth = 3) {
  let ents; try { ents = fs.readdirSync(dir, { withFileTypes: true }); } catch { return null; }
  for (const e of ents) if (e.isFile() && e.name === base) return path.join(dir, e.name);
  if (depth > 0) for (const e of ents) if (e.isDirectory()) { const f = findFile(path.join(dir, e.name), base, depth - 1); if (f) return f; }
  return null;
}

// Returns { conversations: [...], projects: [...] | null } from a zip, folder, or json path.
export function loadChatExport(input) {
  const p = path.resolve(input);
  if (!fs.existsSync(p)) throw new Error(`can't find ${p}`);
  const parse = (b, what) => { try { return JSON.parse(b.toString('utf8')); } catch (e) { throw new Error(`${what} isn't valid JSON (${e.message})`); } };
  const st = fs.statSync(p);
  if (st.isDirectory()) {
    const c = findFile(p, 'conversations.json');
    if (!c) throw new Error(`no conversations.json inside ${p}`);
    const pj = findFile(path.dirname(c), 'projects.json', 0);
    return { conversations: parse(fs.readFileSync(c), 'conversations.json'), projects: pj ? parse(fs.readFileSync(pj), 'projects.json') : null };
  }
  const head = Buffer.alloc(2); { const fd = fs.openSync(p, 'r'); fs.readSync(fd, head, 0, 2, 0); fs.closeSync(fd); }
  if (/\.zip$/i.test(p) || head.toString('latin1') === 'PK') {
    const z = readZip(p);
    const cn = z.names.find(n => /(^|\/)conversations\.json$/.test(n));
    if (!cn) throw new Error('this zip has no conversations.json. Is it the claude.ai data export?');
    const pn = z.names.find(n => /(^|\/)projects\.json$/.test(n));
    return { conversations: parse(z.read(cn), 'conversations.json'), projects: pn ? parse(z.read(pn), 'projects.json') : null };
  }
  const pj = path.join(path.dirname(p), 'projects.json');
  const projects = fs.existsSync(pj) ? parse(fs.readFileSync(pj), 'projects.json') : null;
  const raw = fs.readFileSync(p, 'utf8');
  if (/\.jsonl$/i.test(p) || !/^\s*[\[{]/.test(raw) || (() => { try { JSON.parse(raw); return false; } catch { return true; } })()) {
    // One chat per line. A line that doesn't parse is skipped and counted, never fatal: Claude writes this file in batches.
    const conversations = []; let bad = 0;
    for (const line of raw.split('\n')) { const t = line.trim(); if (!t) continue; try { const v = JSON.parse(t); Array.isArray(v) ? conversations.push(...v) : conversations.push(v); } catch { bad++; } }
    if (!conversations.length) throw new Error(`${path.basename(p)} has no readable chats${bad ? ` (${bad} broken lines)` : ''}`);
    return { conversations, projects, badLines: bad };
  }
  return { conversations: parse(raw, path.basename(p)), projects };
}

// The export's message text has appeared both as a top-level "text" field and as content[] blocks.
function messageText(m) {
  const parts = [];
  if (Array.isArray(m.content)) for (const b of m.content) if (b && b.type === 'text' && typeof b.text === 'string') parts.push(b.text);
  if (parts.length) return parts.join('\n');
  if (typeof m.text === 'string') return m.text;
  return typeof m.content === 'string' ? m.content : '';
}

const CHAT_PROJECT = 'Claude app chats';
// The chat-history tools give a chat's start and last update but not a time per message, so time in
// such a chat is estimated from how many prompts it had: a few minutes per back-and-forth, capped.
export const EST_MIN_PER_PROMPT = 3, EST_MAX_MIN = 90;

// Turns the export into the same aggregate shape the Claude Code scanner produces, plus a chat summary.
export function scanChatExport(input, year) {
  const { conversations, projects, badLines = 0 } = loadChatExport(input);
  const list = Array.isArray(conversations) ? conversations : Array.isArray(conversations?.conversations) ? conversations.conversations : [conversations];
  const A = newAgg();
  const YEAR_START = new Date(year, 0, 1).getTime();
  const minuteMap = new Uint8Array(367 * 1440);
  const mark = (from, to) => { const a = Math.max(0, Math.floor((from - YEAR_START) / 60000)), b = Math.min(minuteMap.length - 1, Math.floor((to - YEAR_START) / 60000)); for (let i = a; i <= b; i++) minuteMap[i] = 1; };
  const day = k => (A.days[k] ||= { prompts: 0, msgs: 0, minutes: 0, tokens: 0, sessions: 0 });
  // What the file held, so a format we don't recognise is reported instead of read as zero.
  const seen = { conversations: 0, messages: 0, inYear: 0, years: {}, convKeys: null, msgKeys: null, badLines, duplicates: 0 };
  const chat = { conversations: 0, messages: 0, artifacts: 0, attachments: 0, webSearches: 0, projects: 0, longest: null, firstDay: null, lastDay: null, estimatedChats: 0 };
  const ids = new Set();

  // A chat known only by its title, times, prompt count and summary (what the chat-history tools return).
  function summaryChat(conv) {
    const start = Date.parse(conv.created_at || conv.updated_at || ''), end = Date.parse(conv.updated_at || conv.created_at || '');
    if (!start) return;
    inc(seen.years, new Date(start).getFullYear());
    if (new Date(start).getFullYear() !== year) return;
    const n = Math.max(1, Math.round(Number(conv.prompts ?? conv.message_count ?? conv.prompt_count) || 1));
    seen.inYear += n; seen.messages += n * 2;
    const first = String(conv.first_prompt || '').trim(), title = String(conv.name || conv.title || '').trim();
    let est = Math.min(EST_MAX_MIN, n * EST_MIN_PER_PROMPT);
    const span = (end - start) / 60000;
    if (span > 0 && span < est && new Date(end).toDateString() === new Date(start).toDateString()) est = Math.max(2, span);
    const d = new Date(start), dk = dayKey(d);
    mark(start, start + est * 60000);
    const D = day(dk); D.minutes += est; D.prompts += n; D.msgs += n; D.sessions++;
    A.prompts += n; A.assistantTurns += n; A.hours[d.getHours()] += n; A.weekdays[d.getDay()] += n;
    inc(A.entrypoints, 'claude.ai', n);
    chat.messages += n * 2; chat.conversations++; chat.estimatedChats++;
    if (first) {
      const words = scorePrompt(A, first);
      if (!A.firstPrompt || start < A.firstPrompt.ts) A.firstPrompt = { ts: start, text: first.replace(/\s+/g, ' ').slice(0, 160), project: 'the Claude app' };
      if (!A.longestPrompt || words > A.longestPrompt.words) A.longestPrompt = { ts: start, words };
    }
    if (!chat.longest || n * 2 > chat.longest.messages) chat.longest = { name: title.slice(0, 80) || 'Untitled chat', messages: n * 2, date: dk };
    A.sessions.push({
      project: CHAT_PROJECT, cwd: null, start, end: start + est * 60000, activeMin: Math.round(est), prompts: n, msgs: n, tokens: 0, entry: 'claude.ai',
      cat: categorize([title, conv.summary || '', first].join(' ').slice(0, 3000)), weekday: d.getDay(),
    });
  }

  for (const conv of list) {
    if (!conv || typeof conv !== 'object') continue;
    // Pages of the chat tools can overlap: count each chat once.
    const id = conv.uuid || conv.id || conv.uri || conv.url || `${conv.name || conv.title || ''}|${conv.created_at || ''}`;
    if (ids.has(id)) { seen.duplicates++; continue; } ids.add(id);
    seen.conversations++; seen.convKeys ||= Object.keys(conv).slice(0, 12);
    const raw = (Array.isArray(conv.chat_messages) && conv.chat_messages) || (Array.isArray(conv.messages) && conv.messages) || [];
    if (!raw.length) { summaryChat(conv); continue; }
    seen.messages += raw.length; if (raw[0] && typeof raw[0] === 'object') seen.msgKeys ||= Object.keys(raw[0]).slice(0, 12);
    const all = raw.filter(m => m && typeof m === 'object')
      .map(m => ({ m, ts: Date.parse(m.created_at || m.updated_at || m.timestamp || conv.created_at) }))
      .filter(x => x.ts);
    for (const x of all) inc(seen.years, new Date(x.ts).getFullYear());
    const msgs = all.filter(x => new Date(x.ts).getFullYear() === year).sort((a, b) => a.ts - b.ts);
    seen.inYear += msgs.length;
    if (!msgs.length) continue;
    const S = { start: msgs[0].ts, end: msgs.at(-1).ts, activeMs: 0, prompts: 0, msgs: 0, text: '', textPrompts: 0, days: new Set() };
    let last = 0;
    for (const { m, ts } of msgs) {
      const d = new Date(ts), dk = dayKey(d);
      if (last && ts > last) { const add = Math.min(ts - last, GAP_CAP_MS); S.activeMs += add; day(dk).minutes += add / 60000; mark(ts - add, ts); }
      else mark(ts, ts);
      if (ts > last) last = ts;
      S.days.add(dk);
      const sender = String(m.sender || m.role || m.author?.role || m.author || '').toLowerCase();
      const text = messageText(m).trim();
      for (const b of Array.isArray(m.content) ? m.content : []) {
        if (b?.type !== 'tool_use') continue;
        if (/artifact/i.test(b.name || '') && (b.input?.command || 'create') === 'create') chat.artifacts++;
        if (/web_search/i.test(b.name || '')) { chat.webSearches++; A.webSearches++; }
      }
      chat.attachments += (m.attachments?.length || 0) + (m.files?.length || 0);
      const model = m.model || conv.model;
      if (sender === 'assistant') {
        chat.messages++; S.msgs++; A.assistantTurns++; day(dk).msgs++;
        if (text) scoreReply(A, text);
        if (typeof model === 'string' && model) (A.models[model] ||= { msgs: 0, input: 0, output: 0, cacheRead: 0, cacheWrite: 0 }).msgs++;
      } else if (sender === 'human' || sender === 'user') {
        chat.messages++;
        if (!text) continue;
        A.prompts++; S.prompts++; day(dk).prompts++;
        A.hours[d.getHours()]++; A.weekdays[d.getDay()]++;
        inc(A.entrypoints, 'claude.ai');
        const words = scorePrompt(A, text);
        if (S.textPrompts < 3) { S.text += ' ' + text.slice(0, 1500); S.textPrompts++; }
        if (!A.firstPrompt || ts < A.firstPrompt.ts) A.firstPrompt = { ts, text: text.replace(/\s+/g, ' ').slice(0, 160), project: 'the Claude app' };
        if (!A.longestPrompt || words > A.longestPrompt.words) A.longestPrompt = { ts, words };
      }
    }
    if (!S.prompts) continue;
    chat.conversations++;
    for (const k of S.days) day(k).sessions++;
    if (!chat.longest || msgs.length > chat.longest.messages)
      chat.longest = { name: String(conv.name || '').trim().slice(0, 80) || 'Untitled chat', messages: msgs.length, date: dayKey(new Date(S.start)) };
    A.sessions.push({
      project: CHAT_PROJECT, cwd: null, start: S.start, end: S.end, activeMin: Math.round(S.activeMs / 60000),
      prompts: S.prompts, msgs: S.msgs, tokens: 0, entry: 'claude.ai', cat: categorize(S.text), weekday: new Date(S.start).getDay(),
    });
  }
  const dayKeys = Object.keys(A.days).sort();
  chat.firstDay = dayKeys[0] || null; chat.lastDay = dayKeys.at(-1) || null;
  if (Array.isArray(projects)) chat.projects = projects.filter(p => !p?.created_at || new Date(p.created_at).getFullYear() === year).length;
  else chat.projects = null; // only the export lists projects
  // The chat tools show no artifacts, files or searches: unknown, not zero.
  if (chat.estimatedChats && chat.estimatedChats >= chat.conversations) chat.artifacts = chat.attachments = chat.webSearches = null;
  return { agg: A, minuteMap, chat, seen };
}
