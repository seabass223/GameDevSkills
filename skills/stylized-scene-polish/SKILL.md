---
name: stylized-scene-polish
description: Improve the readability of a stylized 3D game with shaped lighting, outlines, color grouping, foliage, water and combat effects. Use for toy-like materials, noisy environments or lost silhouettes.
---

# Stylized Scene Polish

Freeze a representative gameplay frame. Shrink it to thumbnail size and remove color temporarily. Identify the player, the next action and the most immediate danger. Fix whichever one disappears first. Respect the existing palette and shape language.

## Separate shapes

- **Flat character.** Give shaded planes a hue related to the environment. Check the character in direct light and shade. For a rim, start with `pow(1.0 - clamp(dot(N,V), 0.0, 1.0), power)` using normalized vectors in the same space. Multiply by a directional mask so the underside stays quiet.
- **Cluttered linework.** Use a darker relative of each local color. For an expanded backface outline, use smooth extrusion normals and control width in screen pixels. Suppress lines on fine facial features. Test near, far and across split normals.
- **Floating scenery.** Compute a normalized height above each prop's actual base. Blend a little terrain color into its foot and add a small contact shadow. Paint foliage roots into that same family, then use the tip weight for light and sway.

## Direct attention over time

In a flooded bell tower, reserve the sharpest light contrast for the bell rope and the player. Reduce contrast behind the rope before increasing its brightness.

| Effect | Try | Failure to check |
| --- | --- | --- |
| Waterline | Compare linear scene and water depths. Break the shallow band with scrolling noise and soften the threshold over a pixel. | Foam follows the camera or outlines objects above water. |
| Energy field | Color the rim independently, leave the center readable and accent intersections. | Bloom hides an enemy's windup. |
| Strike | Synchronize a local material pulse and sparks with confirmed contact. If the game uses hit stop, preserve input buffering and real-time UI. | A miss produces a hit effect or rapid hits obscure the next attack. |
| Air | Cluster drifting particles in lit spaces, fade at birth and death and limit overdraw close to the camera. | Specks look like collectibles or compete with navigation. |

Compare the same camera move before and after with effects enabled and reduced. Check silhouettes at target resolution, color-independent cues, camera cuts and frame cost. Preserve a readable still frame even when all particles are off.

Inspired by [KyLove (@Kong_Hank) on stylized 3D rendering](https://x.com/Kong_Hank/status/2138581990542868943).
