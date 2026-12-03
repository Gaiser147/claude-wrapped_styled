# Writing the copy

After the scan you write `copy.json`: the sentences that make this Wrapped feel like it was written for this one person. The scan already did the counting. You only write words.

## The rules

1. **Numbers come from the scan, never from you.** Every number on the slides and the share card is drawn from `claude-wrapped-<year>.json`. If a line mentions a number, copy it exactly from that file. Never estimate, round differently, or invent a statistic.
2. **The personality type, the four-letter code, the clock label, the rankings and the top percent are fixed.** You can't rename them. That keeps two people's Wrappeds comparable: the same rules give the same labels to everyone. You can write the tagline and the description of the personality they got.
3. **Specific beats clever.** Write about what they actually did: the kind of things they built, asked about, fixed or wrote, the time of day they showed up, the streak, the receipts. A line that could fit anyone is a wasted line.
4. **Warm, short, second person.** "You" and "Claude". Spotify Wrapped tone: a friend who noticed. No jargon, no hype words, no emoji, no exclamation marks in a row, no em dashes.
5. **Write in the language the person talks to you in.** The slide labels and the numbers' units stay English, but your lines can be German, Spanish, anything.
6. **Privacy.** The page is private to them, so project names, chat topics and paraphrased requests are fine in page-only keys. `persona.tagline` also appears in the share video, so it must not name a project, a chat title or a prompt. The script rejects it if it does.
7. **Stay inside the limits.** Each key has a character limit. A line that's too long is dropped and the default text shows instead. The script lists what it dropped. Shorten those lines and run the render again.
8. **Leave a key out to keep the default.** All keys are optional. Write the ones you have something real to say about. Aim for at least `intro.title`, `story.*` and `persona.*`.

## Keys

| Key | Max | Where it shows |
|---|---|---|
| `cover.sub` | 110 | under the cover title |
| `intro.title` | 60 | slide 2 headline (default: "2026 was a big year for you and Claude.") |
| `intro.sub` | 90 | slide 2 second line |
| `first.note` | 90 | under their first prompt of the year |
| `days.note` | 90 | above the streak line on the calendar slide |
| `quiz.right` / `quiz.wrong` | 48 | the quiz answer reaction |
| `hours.note` | 100 | extra line on the hours slide |
| `model.note` | 90 | under the top model share |
| `projects.title` | 56 | top projects headline |
| `skills.note` | 72 | replaces "/x was your song of the year." |
| `usecases.note` | 96 | replaces the line under the genres |
| `clock.note` | 80 | above the busiest weekday |
| `bigday.note` | 80 | on the biggest day slide |
| `receipts.title` | 48 | receipt slide headline |
| `receipts.<item>` | 34 | the small quip under a receipt line. Items: `absolutelyRight`, `please`, `interrupts`, `thanks`, `pushback`, `wow`, `swears`, `commits`, `subagents`, `linesWritten`, `allCaps` |
| `story.title` | 56 | a slide of its own, "Your year", before the personality. Only shown when you write it |
| `story.body` | 200 | two sentences about what their year with Claude was about |
| `story.highlights` | 3 × 44 | up to three moments, as a ranked list |
| `personaTease.title` | 56 | "We figured out your Claude personality." |
| `persona.tagline` | 64 | under the personality name, also in the share video |
| `persona.desc` | 190 | the personality description |

## Shape

Nested or flat keys both work.

```json
{
  "intro": { "title": "2026: the year you asked nicely.", "sub": "And Claude answered, every single time." },
  "story": {
    "title": "Planner, debugger, writer.",
    "body": "You used Claude to plan a Lisbon trip, untangle a React loop and polish the cover letter that got you the interview.",
    "highlights": ["The Lisbon itinerary", "That useEffect loop, finally fixed", "A cover letter that landed"]
  },
  "persona": { "tagline": "Manners first, always.", "desc": "You said please more than almost anyone, and Claude noticed." },
  "receipts": { "please": "Your mother would be proud." }
}
```

## Where the material comes from

- `claude-wrapped-<year>.json`: every number, the top projects, skills, genres, clock, receipts, biggest day, personality.
- `firstPrompt.text`, `chat.longest.name` and the project names: what they were working on.
- In the Claude app, the chats you collected for `chats.json`: their titles and topics are the best material for `story.*`.
- In Claude Code, the project folder names and the use-case genres. Don't open transcripts just to find material. The JSON is enough.
