---
name: realistic-scene-polish
description: Improve realism in an existing 3D game scene through material response, atmosphere, environmental motion and signs of use. Use for flat lighting, uniform surfaces, lifeless terrain or unclear depth.
---

# Realistic Scene Polish

Save a reference camera, exposure, light direction and gameplay path. Identify one visual contradiction at play distance. Describe the cause and make a change that would follow from it. Compare the original and revised frames with identical settings.

## Read the environment

Imagine a coastal tram stop just after a storm. Select the details that fit the actual scene and hardware budget.

| Question | Implementation | Check in motion |
| --- | --- | --- |
| Where would water remain? | Combine low spots with shelter and drainage masks. Deepen damp stone color, vary roughness and restrict strong reflections to pools. | Move past the canopy. Dry seams should interrupt the reflected sign. |
| What is the surface made of? | Separate exposed alloy, painted trim and rubber. Round edges large enough to catch highlights. Concentrate scuffs at luggage height and dirt along seams. | Rotate the key light. The highlight should travel while the wear stays fixed. |
| How far away is the harbor? | Ease distant contrast toward the local sky with view distance. Use sparse shadowed scattering where light passes through the roof. | Walk behind a support. The beam should respond to occlusion and the platform edge should stay legible. |
| What guides the night route? | Use light and color contrast at the ticket machine. Leave enough ambient detail to follow the path. | Approach from the reverse direction at gameplay exposure. |
| How deep is the water? | Estimate water thickness from consistent linear depths. Use stronger absorption in the channel and moving, interrupted froth near pilings. | Inspect shallow angles and screen edges for abrupt changes or missing depth. |
| What just happened? | Choose one trace, such as a torn stub caught under a closing shutter. In snow or mud, stamp actual planted feet into a local height mask with displaced edges. | Watch a turn or stop. Skip stamps while a foot slides through the air. |
| Where is the wind going? | Sample a traveling field in world space. Anchor roots, let light tips respond first and delay stiffer branches. | Follow the gust across adjacent vegetation patches and their detail transitions. |

Example direction for an agent

> Keep the platform geometry, sky and train timing. Make the shelter footprint visible through the way the pavement dries. Capture the same camera crossing the roof line and report the frame cost with reflections enabled.

Keep the cheapest change that resolves the contradiction. Inspect gameplay silhouettes and profile the busiest view before layering another effect.

Inspired by [KyLove (@Kong_Hank) on realism in game scenes](https://x.com/Kong_Hank/status/2138347402813923389).
