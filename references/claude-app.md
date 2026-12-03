# Running in the Claude app

In the Claude app (claude.ai, Claude Desktop chat, or Cowork) there is no `~/.claude` folder to scan. The chats live on Anthropic's servers. There are two ways in, best first.

## 1. The data export (complete and exact)

Ask them to export their data: Settings > Privacy > Export data on claude.ai or Claude Desktop. Anthropic emails a download link that expires after 24 hours. It isn't available from the phone apps, and on Team and Enterprise plans an owner may have to allow it. When they upload the `.zip` (or `conversations.json`), pass it with `--chat`.

## 2. Your chat-history tools (no export needed)

If you have tools that reach their past chats (for example `recent_chats` and `conversation_search`, when the person has turned on chat search in Settings), you collect the chats yourself and write `chats.json`:

1. Page through `recent_chats` from newest to oldest until you reach chats from before January 1 of the year. Keep each chat's title, its created and updated time, and its messages (with their times) wherever the tool returns them.
2. Write them in the export's shape. The reader accepts exactly this:

```json
{
  "source": "claude-app-chat-tools",
  "conversations": [
    {
      "name": "Plan a trip to Lisbon",
      "created_at": "2026-03-14T09:12:00Z",
      "updated_at": "2026-03-14T09:40:00Z",
      "chat_messages": [
        { "sender": "human", "created_at": "2026-03-14T09:12:00Z", "text": "please help me plan 4 days in Lisbon" },
        { "sender": "assistant", "created_at": "2026-03-14T09:13:10Z", "text": "Here's a plan..." }
      ]
    }
  ]
}
```

3. Run `node scripts/wrapped.mjs --chat chats.json --no-open`.

Rules for this file:

- **Only what the tools returned.** Never invent chats, messages, times or counts. If a tool gives a chat's summary but not its messages, write one `human` message with the summary text and one `assistant` message, both at the chat's `updated_at`. It still counts as a chat, a day and a prompt, which is honest.
- If messages have no times of their own, give them the chat's `created_at` and `updated_at`. Hours will come out low: say in one line that hours are a floor, not the full number.
- Keep the file in the working folder and delete it when the Wrapped is done, unless they want to keep it. It holds their chats.
- Say which way you used. The tools may not reach every chat of the year. The export does.

## What a chat-only Wrapped shows

Chats, messages, active days, streak, the quiz, hours, the Claude app slide, genres, the clock, the biggest day, the receipts, your story slide, the personality and the share card. No model, skills, tools, languages, value or top-percent slides, because chats don't carry that data. The personality's trait bars are hidden too, since they are measured on Claude Code sessions.

## Delivering it

The app can't open a browser on their computer. Give them the finished `claude-wrapped-<year>.html` as a file to download and open. It's self-contained and works offline.
