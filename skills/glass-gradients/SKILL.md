---
name: glass-gradients
description: Add procedural glass gradients to game menus, title screens and backgrounds using ten standalone WebGL 2 fragment shaders. Use for patterned glass, frosted gradients, fluted glass, rain streaks or faceted color effects.
---

# Glass Gradients

Use these as opaque, texture-free backgrounds. Each shader bends its own procedural light field. For distortion of an actual scene, replace the light field with a sample of a separately rendered color texture, clamp UVs at its borders and keep the HUD in a later pass. Avoid sampling the target being drawn.

## Choose a surface

![Two rows of shader renders in the order listed below](glass.webp)

| Shader | Visual cue | Try it on |
| --- | --- | --- |
| [01 Reeded](assets/01-reeded.frag) | Narrow blue flutes with a warm light behind them | Title screen |
| [02 Frosted](assets/02-frosted.frag) | Diffused blue and peach with stationary grain | Quiet menu |
| [03 Hammered](assets/03-hammered.frag) | Rounded cold-blue dimples | Ice cavern |
| [04 Block](assets/04-block.frag) | Thick square lenses with bright edges | Arcade lobby |
| [05 Prism](assets/05-prism.frag) | Angular amber facets | Level clear |
| [06 Fishscale](assets/06-fishscale.frag) | Layered green arcs with gold edges | Underwater scene |
| [07 Bullseye](assets/07-bullseye.frag) | Concentric ridges in warm light | Portal |
| [08 Wave](assets/08-wave.frag) | Curving pink and violet ribs | Music menu |
| [09 Rain](assets/09-rain.frag) | Light stretched into falling streaks | Night window |
| [10 Crackle](assets/10-crackle.frag) | Irregular patches of cobalt and white | Crystal chamber |

## Preview

Open [preview.html](preview.html) in a WebGL 2 browser and select all ten `.frag` files from `assets` when prompted. The files stay local. Alternatively, run the following from this skill folder and open [the local preview](http://127.0.0.1:8080/preview.html) to load them automatically.

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Use **Animate** to start motion. Compare patterns at the same settings, then use **Reset** for a still at the original values. **Download .frag** saves the shader source. Set the uniforms below to reproduce your adjustments. **Save PNG** captures the current frame without controls.

## Integrate one shader

Compile the chosen file as GLSL ES 3.00. Keep its version directive first and retain the inspiration credit. Draw a full-screen triangle with a viewport starting at zero. [The preview renderer](preview.js) includes a vertex shader using `gl_VertexID` and a working example of the bindings.

| Uniform | Type | Set before drawing |
| --- | --- | --- |
| `uResolution` | `vec2` | Actual render target width and height in pixels, both positive |
| `uTime` | `float` | Elapsed seconds, or zero for stills and reduced motion |
| `uScale` | `float` | Start at 1. Preview range 0.5 to 2. Larger values enlarge the pattern. |
| `uRelief` | `float` | Start at 1. Zero shows the underlying gradient. Preview maximum is 1.5. |

Update the resolution after a resize. The colors target direct display in the preview. Check color conversion and tone mapping when integrating with a linear lighting pipeline. Scrub time and inspect button labels against the brightest frame. Check small screens for aliasing. If fragment cost is high, lower the background resolution independently or cache a still.

## Check edits

For maintainers with Node, Playwright and Chrome available, run `node tests/render.cjs` from this folder. The [render check](tests/render.cjs) exercises both orientations, each uniform and source downloads. Append `--catalog` to regenerate the preview image after editing the shaders.

These original shaders were inspired by [Areesha Fatima (@areeshhaa) and her ten glass gradients](https://x.com/areeshhaa/status/2137552043342701037). The preview image was rendered from the shader files.
