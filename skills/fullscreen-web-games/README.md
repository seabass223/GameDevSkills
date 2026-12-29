# Fullscreen Web Games

Make a browser game feel at home on a phone or tablet. This skill covers Home Screen installation, fullscreen play, offline launches, and safe updates.

## Try it

Copy this folder to `.agents/skills/fullscreen-web-games/` in your project. Then ask your coding agent to apply the skill.

> Use $fullscreen-web-games to make my game launch from the iPhone Home Screen. Keep the controls clear of the home indicator in both orientations and check that saved games load offline.

## What’s included

- [Skill instructions](SKILL.md) for layout, input, screen wake locks, and offline updates
- [Release guide](references/lossless-packs.md) for smaller downloads and offline installs
- [Fallback decoder](assets/inflate.mjs) for browsers without native gzip decompression

Run `node --test tests/inflate.test.mjs` from this folder to check the decoder.

[Apache License 2.0](LICENSE)
