<p align="center">
  <a href="https://gaiser147.github.io/claude-wrapped_styled/"><img src="docs/readme/banner.jpg" alt="Claude Wrapped: your year with Claude, told like Spotify Wrapped. Presented by AIS." width="100%"></a>
</p>

<p align="center">
  <a href="https://gaiser147.github.io/claude-wrapped_styled/"><img src="docs/readme/btn-get.png" alt="Get your Claude Wrapped" height="56"></a>&nbsp;&nbsp;
  <a href="https://gaiser147.github.io/claude-wrapped_styled/demo.html?demo=1"><img src="docs/readme/btn-preview.png" alt="Watch the preview" height="56"></a>
</p>

<p align="center">
  Paste one prompt into Claude Code, or add the skill to the Claude app, and ask for your Claude Wrapped.<br>
  Your hours, your top model, the skills you played on repeat, your biggest day, the receipts and your Claude personality,<br>
  told as a story with its own soundtrack. Then a share card and a 20-second video to post.
</p>

<p align="center"><sub>Presented by AIS. An unofficial fan project, not affiliated with Anthropic or Spotify.</sub></p>

<br>

<table>
<tr>
<td width="34%" align="center" valign="top">
  <img src="docs/readme/story.gif" alt="The 20-second share video: cover, hours, top model, skills, personality and the share card" width="270">
  <br><sub>The share video, made in your browser. Sample data.</sub>
</td>
<td valign="top">

### Get yours

**Claude Code.** Paste this into a new chat:

```
Install the Claude Wrapped skill from https://github.com/Gaiser147/claude-wrapped_styled into ~/.claude/skills/claude-wrapped, then make my Claude Wrapped.
```

Claude installs the skill, scans your history, writes your story and opens the page. Turn the sound on and swipe up through it.

**Claude app.** [Download the skill](https://github.com/Gaiser147/claude-wrapped_styled/archive/refs/heads/main.zip), upload the zip in Claude under **Settings > Capabilities > Skills** (code execution on), then ask: *"Make my Claude Wrapped."*

**By hand**, with [Node 18+](https://nodejs.org):

```bash
git clone https://github.com/Gaiser147/claude-wrapped_styled ~/.claude/skills/claude-wrapped
```

Then type `/claude-wrapped` in Claude Code. On Windows, clone into `"$env:USERPROFILE\.claude\skills\claude-wrapped"`.

</td>
</tr>
</table>

<br>

## What's inside

Up to 24 full-screen slides you swipe up through like a story (or scroll, on a computer). The soundtrack builds as the reveals get bigger, and the glows are drawn live and pulse with the music. These screenshots use sample data from a made-up user.

| | | | |
|:---:|:---:|:---:|:---:|
| <img src="docs/cover.jpg" width="180" alt="Cover slide"> | <img src="docs/first-prompt.jpg" width="180" alt="Your first prompt of the year"> | <img src="docs/days.jpg" width="180" alt="Days active as twelve calendars"> | <img src="docs/hours.jpg" width="180" alt="Hours with Claude"> |
| **Cover** | **First prompt** | **Days active** | **Hours**, after a quiz |
| <img src="docs/top-model.jpg" width="180" alt="Top model reveal"> | <img src="docs/skills.jpg" width="180" alt="Most-played skills"> | <img src="docs/receipts.jpg" width="180" alt="The receipts"> | <img src="docs/personality.jpg" width="180" alt="Claude personality"> |
| **Top model** | **Top skills** | **The receipts** | **Your personality** |

Along the way: your top projects, Claude's toolbox, your genres, languages, your Claude clock, your biggest day, what the year would have cost at API prices, roughly where you rank, and a slide about your year that Claude writes just for you.

At the end there's a 1080x1920 share card in four colors, and a 20-second vertical video with the soundtrack (about 5 to 8 MB, recorded in your browser in real time, so keep the tab open while it records). Share either one through your phone's or computer's share sheet, or save it. Both leave out your prompts and project names, so they're safe to post.

| | | | |
|:---:|:---:|:---:|:---:|
| <img src="docs/card-1.jpg" width="180" alt="Share card, lime"> | <img src="docs/card-2.jpg" width="180" alt="Share card, lavender"> | <img src="docs/card-3.jpg" width="180" alt="Share card, coral"> | <img src="docs/card-4.jpg" width="180" alt="Share card, cyan"> |

## Same stats, your own story

The code does all the counting, with the same rules for everyone: hours, prompts, days active, streak, top percent, top model, top genre, the personality type and its four-letter code. They sit in the `compare` block of `claude-wrapped-<year>.json` and on the share card in the same layout for everyone, so you can hold your Wrapped next to a friend's.

Then Claude writes the words: a slide about what your year was actually about, your personality's tagline, the little jokes on the receipt. Claude's writing never changes a number. Keys and limits are in [references/copy.md](references/copy.md).

## Run it yourself

```bash
node ~/.claude/skills/claude-wrapped/scripts/wrapped.mjs
```

| Option | What it does |
|:--|:--|
| `--year 2025` | An earlier year, if your history reaches back that far |
| `--name Alex` | The name on the cover |
| `--chat <zip or chats.json>` | Adds your Claude app chats |
| `--out <folder>` | Where the page goes (default `~/claude-wrapped/`) |
| `--no-open` | Don't open the browser |
| `--from <json> --copy copy.json` | Re-render with your own words, without scanning again |

Run on its own, it uses the default texts. The page is one file, `claude-wrapped-<year>.html`, so you can open it again any time.

<details>
<summary><b>Using the Claude app</b></summary>

<br>

Your Claude Code history is on your computer, but your Claude app chats live on claude.ai. There are two ways to bring them in.

**Inside the Claude app.** Add the skill as above and ask for your Claude Wrapped. If chat search is on, Claude can collect this year's chats with its chat-history tools, or you upload your data export. Claude hands you the finished page as a file. Details in [references/claude-app.md](references/claude-app.md).

**The data export**, which is complete and exact:

1. On claude.ai or Claude Desktop, go to Settings > Privacy and click "Export data". It can't be done from the phone apps.
2. Anthropic emails you a download link. Download the zip right away, because the link expires after 24 hours.
3. Run `/claude-wrapped` and tell Claude where the zip is, for example "use my export at ~/Downloads/data-2026-12-01.zip".

You don't need to unzip it. On Team and Enterprise plans an owner may need to allow exports first. The export format isn't published, so if your export reads as zero chats, the script prints what it found. Please open an issue with that output (not your chats).

</details>

<details>
<summary><b>Privacy</b></summary>

<br>

In Claude Code everything runs on your computer and nothing is uploaded. In the Claude app it runs in Claude's own workspace for your conversation, like any file Claude makes for you. The page shows your first prompt of the year, your project folder names and your longest chat's title. The share card and the share video leave all of those out, so they're safe to post.

</details>

<details>
<summary><b>Want a full year next time?</b></summary>

<br>

Claude Code deletes sessions older than 30 days by default. To keep a whole year, add this to `~/.claude/settings.json`:

```json
{ "cleanupPeriodDays": 400 }
```

</details>

<details>
<summary><b>The project site</b></summary>

<br>

The [project site](https://gaiser147.github.io/claude-wrapped_styled/) opens like the Wrapped itself and plays the real player with sample data. Its source is in `site/`. `node scripts/build-site.mjs` builds it into `_site/`, and `.github/workflows/pages.yml` publishes it on every push to `main` (Settings > Pages > Source: GitHub Actions).

</details>

## License

MIT. The AIS logo in `assets/` is a trademark of AI Automation Society and isn't covered by the license. Archivo is under the SIL Open Font License (`assets/fonts/OFL.txt`).
