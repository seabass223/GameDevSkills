# Choosing a game development skill

If the user requests a specific skill, go straight to it. Otherwise, use this table first. Open a skill only if it would change how you approach or verify the task. **No match is a valid result.** Routine renames, pathfinding fixes and Git operations usually need none.

## Choose the closest match

| Requested outcome | Open first | Selection cue |
| --- | --- | --- |
| Build or test a web game, fix viewport or controls, keep the screen awake or compress a release | [fullscreen-web-games](skills/fullscreen-web-games/SKILL.md) | Default for an unspecified game prototype. Skip for native-only, desktop-only or design-only work. |
| Configure a Home Screen manifest, enable offline play or fix stale cached builds | [manifest-offline-cache](skills/manifest-offline-cache/SKILL.md) | Only when requested or accepted. A manifest alone doesn't require a worker. |
| Balance income, costs, crafting or trade | [game-economy](skills/game-economy/SKILL.md) | Can players afford or obtain the upgrade? |
| Design loot, unlocks or persistent progression | [game-rewards](skills/game-rewards/SKILL.md) | Is the upgrade useful, eligible and worth choosing? |
| Generate a 3D island, landscape or village from a seed | [Procedural Worlds ↗](https://github.com/proyecto26/procedural-island-skills/blob/main/skills/procedural-worlds/SKILL.md) | Use Proyecto 26's skill for repeatable terrain, waterways and walkable buildings. |
| Make a 3D world believable | [realistic-scene-polish](skills/realistic-scene-polish/SKILL.md) | Materials, light or movement feel physically wrong. |
| Make stylized gameplay readable | [stylized-scene-polish](skills/stylized-scene-polish/SKILL.md) | Silhouettes disappear, colors compete or hits lack impact. |
| Choose grass, crops or wildflowers for a game environment | [procedural-ground-cover](skills/procedural-ground-cover/SKILL.md) | WeedsJS planting, terrain and player contact references. |
| Study a tree's growth or response to wind | [tree-wind](skills/tree-wind/SKILL.md) | Living Forest examples at branch, leaf and canopy scale. |
| Choose a cloud formation, wind or lighting | [volumetric-clouds](skills/volumetric-clouds/SKILL.md) | Cloud Lab studies and renderer guide. |
| Build an endless road, ride or flight in Spline | [Endless Scene ↗](https://github.com/josazar/skill-endless-scene/blob/main/skills/endless-scene/SKILL.md) | Use Joseph Azar's upstream skill directly. |
| Show depth behind a window as the camera moves | [window-parallax](skills/window-parallax/SKILL.md) | For rooms the player cannot enter. |
| Draw a decorative glass background in WebGL 2 | [glass-gradients](skills/glass-gradients/SKILL.md) | Procedural patterns only. Live refraction needs additional work. |
| Turn a portrait into an editable Blender head | [Anyone3D ↗](https://github.com/CharlieDreemur/Anyone3D/blob/main/SKILL.md) | Use CharlieDreemur's upstream skill for geometry and expression controls. |
| Direct a speaking character | [facecue](skills/facecue/SKILL.md) | Sync facial motion, gestures or captions to dialogue. |
| Choose a voice or refine a spoken take | [kokoro-studio](skills/kokoro-studio/SKILL.md) | Speech, pronunciation and phoneme timing. |
| Design or edit a game sound effect | [stablesfx-studio](skills/stablesfx-studio/SKILL.md) | One-shots, variations and ambient loops. |
| Plan an original song or instrumental in YuE2 Studio | [yue2-studio](skills/yue2-studio/SKILL.md) | Use when the user specifically requests YuE2. |
| Turn rough playtest notes into a reproducible change | [voice-game-brief](skills/voice-game-brief/SKILL.md) | Skip when the change and acceptance criteria are already clear. |
| Draft a public progress post from a build or playtest | [game-devlog](skills/game-devlog/SKILL.md) | Internal test reports and commit messages usually need no skill. |

## Read only what the task needs

1. **Confirm the fit.** If uncertain, check just the candidate's `description` at the top of `SKILL.md`. Drop it if the scope doesn't fit.
2. **Read the selected skill.** Apply its relevant steps and checks. Add another skill only for a separate decision. An unusable drop calls for rewards. If reselling it also breaks the market, add economy.
3. **Follow links on demand.** Resolve paths relative to the file containing them. For a reeded title screen, load just the reeded shader. Leave the other shaders, preview, tests and source posts for tasks that need them.

For a hosted game without offline support, the fullscreen workflow asks once if the user hasn't decided. Leave the offline skill unopened unless requested or accepted.

## Curating new references

Link directly to an existing upstream skill. If the source has no skill, write a short local guide to its ideas and the relevant upstream resources. Credit the author in the guide and README. Keep reference additions documentation-only unless the user explicitly requests an implementation.
