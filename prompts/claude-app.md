# Claude Wrapped in the Claude app

**For Claude.** The person pasted a prompt that asks for their Claude Wrapped and points here. They are in the Claude app (claude.ai, Claude Desktop, the phone apps, or Cowork). They asked for their whole year, so collect it all. Find everything yourself and don't ask them for anything unless a step below says to.

## Never

- Never ask for, start or suggest a claude.ai data export. That includes the end, as a way to "get the full picture". It is too much work for them, and the steps below get the year without it.
- Never use a browser, Claude in Chrome or computer use for this.
- Never invent chats, counts or times. Write only what your tools return.

## 1. Check your two tools

- **Chat history:** `recent_chats` (and `conversation_search`). If you don't have them, tell them in one line to turn on **Search and reference chats** in Settings (under "Your Claude", or "Memory" in older layouts), then to send the same prompt again in a new chat. Stop there.
- **Code execution:** a sandbox where you can run commands and create files. If you don't have it, tell them in one line to turn on code execution and file creation in Settings > Capabilities, then to send the prompt again. Stop there.

## 2. Get the renderer

In the sandbox:

```bash
git clone --depth 1 https://github.com/Gaiser147/claude-wrapped_styled /tmp/claude-wrapped && node --version
```

Node 18 or newer is needed. If the clone is blocked, code execution's network access doesn't allow GitHub. Tell them to allow it in Settings > Capabilities (the default "Package managers only" setting includes github.com), and stop.

## 3. Collect the whole year

1. Call `recent_chats` with `n` 20, newest first.
2. **Right after each call**, append that page to `/tmp/chats.jsonl` with one short command, one line per chat (format below). Writing as you go means nothing is lost and you don't hold the year in your head.
3. Call again with `before` set to the oldest `updated_at` from the page you just got. Repeat.
4. Stop when a page reaches chats from before January 1 of this year, or brings nothing older.

They asked for the **whole year**, so keep going past the usual handful of calls. Stopping after five calls leaves out most of the year. A busy year takes 30 to 60 calls, and that is expected. Stop at 100 calls at most.

One line per chat:

```json
{"id": "<chat uri or url, if shown>", "name": "<title>", "created_at": "2026-03-14T09:12:00Z", "updated_at": "2026-03-14T09:40:00Z", "prompts": 6, "first_prompt": "<their first message, up to 300 characters>", "summary": "<up to 300 characters of what the tool showed>"}
```

- `prompts`: how many messages *they* sent in that chat, counted from what the tool shows. If it shows only a summary, give your honest count from that summary, at least 1. Don't round up.
- `created_at`: if the tool gives only one time, use it for both fields.
- `first_prompt`: only their own words, when the tool shows them. Leave it out otherwise. Never put a summary here.
- Keep each line short. Duplicates across pages are fine, because the script drops them.
- If the tool gives every message its own time, you may write that chat in the export shape instead: `{"name", "created_at", "updated_at", "chat_messages": [{"sender": "human" or "assistant", "created_at", "text"}]}`. Real times make the hours exact, and mixing both shapes in one file is fine.
- Chats inside Projects may not show up in `recent_chats`. If you know they use Projects, say so in one line at the end.

## 4. Build it

```bash
cd /tmp/claude-wrapped && node scripts/wrapped.mjs --chat /tmp/chats.jsonl --out /tmp/wrapped --no-open
```

Add `--name <their first name>` if you know it. The script prints a summary, including how many chats it read and how many duplicates it skipped.

Then write their copy. Read `/tmp/wrapped/claude-wrapped-<year>.json` and `/tmp/claude-wrapped/references/copy.md`, write `/tmp/copy.json`, and render again:

```bash
node scripts/wrapped.mjs --from /tmp/wrapped/claude-wrapped-<year>.json --copy /tmp/copy.json --out /tmp/wrapped --no-open
```

Fix and rerun if it lists dropped lines.

## 5. Hand it over

- Copy `/tmp/wrapped/claude-wrapped-<year>.html` to the folder your environment uses for files you give the person (for example `/mnt/user-data/outputs/`) and share it as a file. Don't paste it as an artifact: it is one large self-contained page with music and works best opened as a file.
- Give a short teaser without spoiling the reveals: days active, longest streak, top genre, and that a personality waits at the end. Tell them to turn the sound on and swipe up.
- Say in one line how far back you reached ("your chats from January 3 on"). If you stopped before January 1 because of the call limit, say that too.
- The hours are estimated from how many prompts each chat had, because the chat tools don't give a time per message. The slide says so. Mention it only if they ask.
- Delete `/tmp/chats.jsonl` and `/tmp/copy.json` when you're done. They hold their chats.

## They also use Claude Code

If you are in Cowork, or anywhere else you can ask for access to a folder on their computer, and they also use Claude Code, ask once for their `.claude` folder in their home directory. If they allow it, add `--claude-dir <that folder>` in step 4 so the Claude Code part joins in. If they say no, go on without it.

## What a chat-only Wrapped shows

Chats, messages, days active, the streak, the quiz, hours, the Claude app slide, genres, the clock, the biggest day, the story slide, the personality and the share card. There are no model, skills, tools, languages, value or top-percent slides, because chats don't carry that data. The receipts are left out when you only had summaries, because they count the person's own words, and so are artifacts, files and projects, which the chat tools don't show. The personality's trait bars are hidden too.
