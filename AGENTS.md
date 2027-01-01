# Choosing a game development skill

If the user requests a specific skill, go straight to it. Otherwise, use this table first. Open a skill only if it would change how you approach or verify the task. **No match is a valid result.** Routine renames, pathfinding fixes and Git operations usually need none.

## Choose the closest match

| Requested outcome | Open first | Selection cue |
| --- | --- | --- |
| Build or test a web game, fix viewport or controls, keep the screen awake or compress a release | [fullscreen-web-games](skills/fullscreen-web-games/SKILL.md) | Default for an unspecified game prototype. Skip for native-only, desktop-only or design-only work. |
| Configure a Home Screen manifest, enable offline play or fix stale cached builds | [manifest-offline-cache](skills/manifest-offline-cache/SKILL.md) | Only when requested or accepted. A manifest alone doesn't require a worker. |
| Balance income, costs, crafting or trade | [game-economy](skills/game-economy/SKILL.md) | Can players afford or obtain the upgrade? |
| Design loot, unlocks or persistent progression | [game-rewards](skills/game-rewards/SKILL.md) | Is the upgrade useful, eligible and worth choosing? |
| Make a 3D world believable | [realistic-scene-polish](skills/realistic-scene-polish/SKILL.md) | Materials, light or movement feel physically wrong. |
| Make stylized gameplay readable | [stylized-scene-polish](skills/stylized-scene-polish/SKILL.md) | Silhouettes disappear, colors compete or hits lack impact. |
| Show depth behind a window as the camera moves | [window-parallax](skills/window-parallax/SKILL.md) | For rooms the player cannot enter. |
| Draw a decorative glass background in WebGL 2 | [glass-gradients](skills/glass-gradients/SKILL.md) | Procedural patterns only. Live refraction needs additional work. |
| Turn rough playtest notes into a reproducible change | [voice-game-brief](skills/voice-game-brief/SKILL.md) | Skip when the change and acceptance criteria are already clear. |
| Draft a public progress post from a build or playtest | [game-devlog](skills/game-devlog/SKILL.md) | Internal test reports and commit messages usually need no skill. |

## Read only what the task needs

1. **Confirm the fit.** If uncertain, check just the candidate's `description` at the top of `SKILL.md`. Drop it if the scope doesn't fit.
2. **Read the selected skill.** Apply its relevant steps and checks. Add another skill only for a separate decision. An unusable drop calls for rewards. If reselling it also breaks the market, add economy.
3. **Follow links on demand.** Resolve paths relative to the file containing them. For a reeded title screen, load just the reeded shader. Leave the other shaders, preview, tests and source posts for tasks that need them.

For a hosted game without offline support, the fullscreen workflow asks once if the user hasn't decided. Leave the offline skill unopened unless requested or accepted.
