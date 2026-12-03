# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Claude Code and Claude app users who want a playful look back at their year with Claude. They run `/claude-wrapped` once, near the end of the year, open the generated page in a desktop or phone browser, swipe up through it with sound on, and then save or post the share card.

## Product Purpose
A Claude Code skill that reads the local Claude Code history (or, in the Claude app, the year's chats through the chat-history tools) and turns it into a Spotify Wrapped style story: full-screen 9:16 slides with generated music, a guess-the-number quiz, a Claude personality, and a 1080x1920 share card. Success: the person taps through to the end and shares the card.

## Positioning
Everything is computed and rendered on the user's own machine from their own logs; nothing is uploaded. The output is one self-contained HTML file with its own live-synthesized soundtrack.

## Capabilities and Constraints
- One HTML template (`assets/template.html`) with inlined data and logos; Node 18 scripts build it. No build step, no framework.
- Slides without data are skipped; a chat-only Wrapped has fewer slides.
- `?demo=1` shows sample data for a made-up user; `?mute=1` starts muted.
- Controls: swipe up / scroll down for next, swipe down / scroll up for back, press-and-hold to pause, a tap only ripples; full screen on the first gesture, off via the top-right button (remembered); arrow keys, space, `p`, `m`.
- The share card must never show prompt text, project names, or chat titles.

## Brand Commitments
- "Presented by AIS" with the AIS horizontal lockup (`assets/ais-logo-on-*.png`); never recolor the logo or add effects.
- An unofficial fan project; must say it is not affiliated with Anthropic or Spotify, and must not use Spotify's or Anthropic's logos.
- Visual direction requested by the owner (Dec 2026): follow Spotify Wrapped 2026 (dark ground, green with neon accents, heavy grain, topographic contours and wave ripples, audio-reactive shapes).

## Evidence on Hand
Sample screenshots in `docs/` are rendered from the built-in demo data of a made-up user; they must stay labeled as sample data.

## Product Principles
- Private by default: nothing leaves the machine, and the shareable artifact is safe to post.
- Reveal, don't report: every number is staged as a moment, not a dashboard.
- Degrade gracefully: missing data skips slides rather than showing zeros.
