---
name: window-parallax
description: Add convincing depth behind non-enterable windows in a 3D game. Use for interior mapping, baked shopfronts or view-dependent parallax when drawing every room is too costly.
---

# Window Parallax

Choose a test window with a near object that hides part of a distant sign. Record a sideways walk, an approach and a grazing view. Keep the frame and glass reflections separate from the room so they stay on the facade.

## Choose the least expensive representation

- For a distant facade, start with a single baked image. For a simple room, intersect the view ray with a box in window-local space and sample the hit face.
- If the sign needs to appear from behind the object during the walk, try several baked color and depth views. Budget capture storage and texture reads against the cost of the hidden meshes.
- Keep traversable spaces and gameplay-critical occupants in the live scene.

## Reconstruct an occluded shopfront

Use a pane at local `z = 0` with positive Z pointing indoors. Place capture eyes across a plane outside, looking through the same physical opening with off-axis projections. Save color with fixed exposure and the visible surface's pane-relative Z in consistent units. Reserve a separate validity flag for missing data. Pad atlas tiles or use texture arrays.

For a pane point `P` and inward view direction `R`, form a candidate room point `X = P + R * (z / R.z)`. Reject grazing or outward rays before division. Intersect the line from each capture eye `E` to `X` with the pane to locate its sample.

```glsl
vec2 paneHit = mix(E.xy, X.xy, -E.z / (X.z - E.z));
vec2 uv = (paneHit - paneMin) / paneSize;
```

Project the live ray back to the capture plane and start with the surrounding grid views. March within the room bounds. If a valid view sees farther than the candidate along that capture ray, the candidate is in free space. Refine the first crossing with valid support. Ignore out-of-tile samples and de-emphasize views whose nearer occluders disagree with the hit. Normalize the remaining angular and depth weights. Fall back to a cheaper room when coverage runs out.

## Verify the illusion

At zero depth every capture must agree on the window coordinates. From a capture eye its own sample should stay fixed as the candidate moves along the ray. Test these identities before tuning blending. Inspect tile boundaries, duplicated signs and foreground leaks. Compare GPU time and resident bytes, including mipmaps, with the baseline at street scale.

Based on [Janek Mann (@janekm) and his depth-assisted experiment](https://x.com/janekm/status/2138364897151119672), which credits [Andrew DiZenzo (@andrew_dizenzo) for the original walkthrough](https://x.com/andrew_dizenzo/status/2137987626288431266).
