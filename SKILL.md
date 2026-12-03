---
name: claude-wrapped
description: Use when someone says "claude wrapped", "/claude-wrapped", "my Claude Wrapped", "my year with Claude", "my year in Claude Code", or asks for a Spotify Wrapped style recap of how they used Claude. Works in Claude Code (reads the local session logs) and in the Claude app (collects the year's chats with the chat-history tools). The code computes every number and the personality with the same rules for everyone, so Wrappeds stay comparable; Claude then writes the personal copy (story, taglines, quips) into copy.json. Builds a Wrapped-style story page with music, a quiz, a Claude personality, a shareable 1080x1920 card and a 20-second share video, presented by AIS. Nothing is uploaded.
argument-hint: [--year 2026] [--name Alex]
---

# Claude Wrapped

One command turns a person's Claude history into a Spotify Wrapped style story: up to 24 full-screen slides with a soundtrack, then a share card and a share video they can save and post. No API key, no install, no upload.

The code is fixed and does the counting. Your job is to get their data in, then write the words. Every number, ranking and the personality type come from the scan, with the same rules for everyone, so two people's Wrappeds can be compared side by side. The sentences around them are yours, written for this one person.

## Where the data comes from

You find the data yourself. Never ask for, start or suggest a claude.ai data export, and never use a browser for this.

- **Claude Code** (terminal, IDE, the Code tab in Desktop): the session logs on this computer. The scan finds them. If it doesn't, search as [prompts/claude-code.md](prompts/claude-code.md) step 2 says.
- **The Claude app** (claude.ai, Desktop chat, the phone apps, Cowork): collect the whole year's chats with your chat-history tools into `chats.jsonl`, exactly as [prompts/claude-app.md](prompts/claude-app.md) says.
- Both together when you can reach both: Claude Code logs plus `--chat`.

## Run it

1. Check Node is there (18 or newer): `node --version`. If it's missing, tell them to install Node LTS from nodejs.org and stop.

2. Where are you?
   - In the Claude app, with no `~/.claude` folder: follow [prompts/claude-app.md](prompts/claude-app.md) from its step 1. It ends with steps 4 and 5 here.
   - In Claude Code: run without `--chat`. If they already have a claude.ai export on disk, see [prompts/claude-code.md](prompts/claude-code.md), "Claude app chats".

3. Scan. Pass `--year` and `--name` if they gave them.

   ```bash
   node "<this skill folder>/scripts/wrapped.mjs" [--chat "<chats.jsonl or export>"] [--claude-dir "<folder>"] --no-open
   ```

   - It prints progress to stderr and the page path to stdout, and writes `claude-wrapped-<year>.json` next to the page (default folder `~/claude-wrapped/`, change with `--out`).
   - Big histories take a minute or two (about 2 minutes for 30 GB). Run it in the background if you can, and tell them it's scanning.
   - No history: search as [prompts/claude-code.md](prompts/claude-code.md) step 2 says, then rerun with `--claude-dir`. Only when that finds nothing, tell them what you searched.
   - Couldn't read the chat file: it still builds from the Claude Code logs. Tell them what failed.

4. Write the copy. Read `claude-wrapped-<year>.json`, then write `copy.json` following [references/copy.md](references/copy.md): a story slide about their year, a personality tagline and description in their words, and the lines where you have something specific to say. Then render it, with no rescan:

   ```bash
   node "<this skill folder>/scripts/wrapped.mjs" --from "<out>/claude-wrapped-<year>.json" --copy copy.json
   ```

   The script checks every line (keys, length, privacy on what reaches the share video) and lists what it dropped. Shorten those and run it again. It takes a second. Without `--no-open` it opens the page in their browser. In the Claude app, hand them the `.html` file instead.

5. Give them a short teaser without spoiling the reveals: their hours, top model or top genre, and that a personality is waiting at the end. Then give the page path and tell them to turn the sound on and swipe up (or scroll) through it.

6. If `coverage.partial` is true, tell them in one line: Claude Code deletes sessions older than 30 days by default, so the Claude Code part starts on `coverage.codeFirstDay`. Adding `"cleanupPeriodDays": 400` to `~/.claude/settings.json` keeps a full year for next time. Don't change their settings unless they ask. 

## Comparing with others

`compare` in the JSON holds the same fields for everyone: hours, prompts, active days, longest streak, top percent, API value, top model, top genre, personality key, four-letter code, clock label and which sources were read. The share card shows the same fixed stats in the same layout. Your copy never changes any of it. If they ask how they stack up against a friend, put the two `compare` blocks side by side. When one was chat-only and the other Claude Code, say so, because hours and value aren't measured the same way.

## What's in the story

Cover, intro, first prompt of the year (typed out), days active as twelve little calendars with the longest streak, a guess-the-hours quiz, hours with Claude, prompts and words (as a shelf of novels), top model reveal, top projects, the Claude app (chats, messages, artifacts, projects, files, longest chat; only with chats), most-played skills, Claude's toolbox, use-case "genres", languages, the Claude clock (peak hour and a time-of-day label), the biggest day, the receipts (please, thank you, "You're absolutely right", Esc presses), the API-price value of the year, a top-percent estimate, your year in your own words (the story slide, only when you write it), the Claude personality (12 types plus a four-letter code), and the share card. The end screen has icon buttons: make a video, share the image, save the image, replay. The video is a 1080x1920 recap of about 20 seconds with the soundtrack, recorded in the browser in real time (MP4 where the browser can, otherwise WebM), sized to stay under about 16 MB.

Slides without data are skipped. A chat-only Wrapped has no model, skills, tools, languages, value, or top-percent slides, because chats don't carry that data.

Controls: swipe up or scroll down to go forward, swipe down or scroll up to go back, press and hold to pause. A tap only leaves a ripple. The page goes full screen on the first tap, click or key; the button at the top right turns that off and remembers it. Arrow keys, space, `p` (pause), and `m` (mute) work on desktop. `?mute=1` on the URL starts muted. `?demo=1` shows sample data.

## Privacy

- `chats.jsonl` holds their chats. Delete it when you're done unless they want to keep it.
- The scan reads `~/.claude/projects/**.jsonl`, `~/.claude/history.jsonl`, and `~/.claude/stats-cache.json` (or `CLAUDE_CONFIG_DIR` if set), plus the chat file passed with `--chat`. Nothing leaves the machine.
- The page shows the first prompt of the year, project folder names, and the title of their longest chat. The share card and the share video never show prompt text, project names, or chat titles, so they're safe to post.
- Say so if they ask whether it's safe to share.

## Files

- `scripts/wrapped.mjs`: walks the history, runs the scan on worker threads, merges the chats, computes the stats, writes the JSON and the page.
- `scripts/scan-worker.mjs`: parses Claude Code transcripts (models, tools, skills, slash commands, MCP, languages, use cases, receipts, active time).
- `scripts/chat-export.mjs`: reads Claude app chats (`chats.jsonl` from the chat tools, or a claude.ai export) into the same shape.
- `scripts/common.mjs`: the scoring rules both readers share (genres, receipts, word counts), in English and German.
- `scripts/copy.mjs`: the copy keys, their limits, and the checks on `copy.json`.
- `references/copy.md`: how to write the copy. `prompts/claude-code.md` and `prompts/claude-app.md`: the two entry points, with how to find the data in each.
- `assets/template.html`: the story player, the live glow renderer, the music engine, the share card, and the share video. The data and the AIS logos are inlined into it, so the output is one self-contained HTML file.
- `assets/ais-logo-on-*.png`: the AIS horizontal lockup for the "Presented by" footer. Never recolor it or add effects.

## Estimates

- Hours are wall-clock time with Claude actively working or being prompted, with gaps over 10 minutes cut. Chats collected with the chat tools have no time per message, so each counts 3 minutes per prompt, at most 90 minutes, and the hours slide says it's an estimate. Parallel sessions and chats are counted once, and the "Claude logged X hours" line shows the summed total.
- Value uses Anthropic list prices per model on Claude Code token counts. Chats add nothing to it, since they carry no token counts. It isn't what a subscriber paid, and the slide says so.
- The top percent comes from a log-normal fit to Anthropic's published Claude Code figure (about $13 per active day on average, under $30 for 90% of users). It's an estimate, and the slide footnote says that too.
- The claude.ai export format isn't published. The reader accepts both message shapes seen so far (a `text` field and `content` blocks). If a real export reads as zero chats, check its `conversations.json` against `chat-export.mjs`.
