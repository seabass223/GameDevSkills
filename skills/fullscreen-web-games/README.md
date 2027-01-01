# Fullscreen Web Games

Make a browser game feel at home on a phone or tablet. This skill covers fullscreen play, Home Screen layouts, touch and gamepad controls.

## Try it

Copy this folder to `.agents/skills/fullscreen-web-games/` in your project. Then ask your coding agent to apply the skill.

> Use $fullscreen-web-games to make my game launch from the iPhone Home Screen. Keep the controls clear of the home indicator in both orientations.

For optional Home Screen installation metadata, offline caching and updates, copy [`manifest-offline-cache`](../manifest-offline-cache/) alongside this folder.

## What’s included

- [Skill instructions](SKILL.md) for layout, input, and screen wake locks
- [Release guide](references/lossless-packs.md) for smaller downloads
- [Fallback decoder](assets/inflate.mjs) for browsers without native gzip decompression

Run `node --test tests/inflate.test.mjs` from this folder to check the decoder.

[Apache License 2.0](LICENSE)
