# Claude Wrapped in Claude Code

**For Claude.** The person pasted a prompt that asks for their Claude Wrapped and points here. You are in Claude Code (terminal, IDE, or the Code tab in Claude Desktop). Their history is on this computer. Find it yourself and don't ask them for anything unless a step below says to.

## Never

- Never ask for, start or suggest a claude.ai data export. That includes the end.
- Never use a browser, Claude in Chrome or computer use for this. Everything you need is on disk.
- Never say you can't find their data before you have done every search in step 2.

## 1. Install or update the skill

The skill folder is `~/.claude/skills/claude-wrapped` (on Windows `%USERPROFILE%\.claude\skills\claude-wrapped`).

- If it exists, update it: `git -C ~/.claude/skills/claude-wrapped pull --ff-only`.
- Otherwise: `git clone --depth 1 https://github.com/Gaiser147/claude-wrapped_styled ~/.claude/skills/claude-wrapped`.
- Check `node --version` is 18 or newer. If Node is missing, tell them to install Node LTS from nodejs.org, and stop.

## 2. Scan, and find the history if the scan doesn't

Run the scan. Big histories take a minute or two, so run it in the background if you can and tell them it's scanning:

```bash
node ~/.claude/skills/claude-wrapped/scripts/wrapped.mjs --no-open
```

It looks in `CLAUDE_CONFIG_DIR`, `~/.claude`, `~/.config/claude` and, under WSL, every `/mnt/c/Users/*/.claude`.

If it prints "No Claude Code history found" or "No Claude Code sessions from <year>", search before you give up:

1. Find every Claude Code `projects` folder in their home directory:
   - macOS and Linux: `find "$HOME" /mnt/c/Users -maxdepth 5 -type d -path '*claude*/projects' 2>/dev/null`
   - Windows PowerShell: `Get-ChildItem $env:USERPROFILE -Directory -Recurse -Depth 4 -Filter projects -ErrorAction SilentlyContinue | Where-Object FullName -like '*claude*'`
2. Pick the one with the most `.jsonl` files changed this year, and run the scan again with `--claude-dir <the folder that holds projects/>`.
3. If no folder has sessions from this year but one has older ones, offer `--year <that year>`.
4. If there's still nothing, say what you searched in one or two lines. Then tell them that if they mostly use the Claude app, the Claude app prompt on https://gaiser147.github.io/claude-wrapped_styled/ makes their Wrapped there.

## Claude app chats

Claude Code can't reach their claude.ai chats, and that's fine: the Wrapped is complete without them. Only if they already have a claude.ai export on disk (a `data-*.zip` from the last few weeks in Downloads that contains `conversations.json`) add it with `--chat <the zip>` and tell them which file you used. Don't ask them to make one.

## 3. Finish

Follow `~/.claude/skills/claude-wrapped/SKILL.md` from step 4: write their copy, render, give a teaser, and mention the 30-day limit if `coverage.partial` is true. Finally tell them that `/claude-wrapped` runs it again next time.
