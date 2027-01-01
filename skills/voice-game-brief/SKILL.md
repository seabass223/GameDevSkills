---
name: voice-game-brief
description: Turn dictated or free-form game design feedback into a playable change and a reproducible playtest. Use when a developer describes game feel conversationally or supplies rough playtest notes.
---

# From Voice Notes to a Playable Change

Read the notes in order. Keep the speaker's last clear correction, preserve constraints and separate observations from proposed fixes. Do not treat every passing idea as a feature request. For a design-only request, deliver a brief. For an implementation request, carry the agreed change through a playtest.

## Translate feel into a check

Use the player's situation, input, visible response and what must stay the same. Find a repeatable route or saved state. Record a baseline before choosing a number. If several causes fit, change the smallest reversible variable and compare the same input sequence.

> I keep clipping the arch when I let go. Maybe move the arch? Actually keep the course. I want the kite to settle sooner, but the dive feels great.

| Part | Working brief |
| --- | --- |
| Symptom | The kite drifts into the arch after steering returns to neutral. |
| Preserve | Course geometry, full-stick turning and dive acceleration. |
| Experiment | Inspect neutral input and lateral velocity first. If input is zero but drift persists, tune lateral damping only during release. |
| Replay | Release at the pennant at matched speed. Compare sideways travel, clearance and dive time. Repeat at two frame rates and with the opposite turn. |

Keep speculative features in a short parking list only if they help the next decision. If a contradiction changes the core mechanic, ask a focused question. Otherwise state the assumption and continue. End with what changed, how to reproduce it and what still needs the player's judgment.

Inspiration came from [kamron (@kamron_gg) describing voice-led game creation](https://x.com/kamron_gg/status/2137608277433401809). The brief and test procedure are original to this project.
