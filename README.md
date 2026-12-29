# Game Dev Skills

[Mobile Game Development](mobile-game-development/SKILL.md) helps coding agents build browser games that fit phone and tablet screens, switch between touch and gamepad controls, and keep saves intact through offline updates.

Copy the [mobile-game-development](mobile-game-development/) folder into your project's `.agents/skills/` directory. Then ask your agent to try a task like this one.

> Check my game in both orientations on iPhone and iPad. Keep the controls clear of the home indicator and verify that I can resume offline.

The [release guide](mobile-game-development/references/lossless-packs.md) includes a gzip packing example. This repository supplies a compatible [fallback decoder](mobile-game-development/assets/inflate.mjs) for browsers without native decompression.

[Apache License 2.0](LICENSE)
