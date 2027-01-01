---
name: volumetric-clouds
description: Consult Lovis Odin's Cloud Lab for WebGL 2 cloud formations, airflow and lighting. Use to choose a sky treatment, evaluate cloud motion or integrate the existing renderer.
---

# Volumetric Clouds

Refer to [Cloud Lab by Lovis Odin (@lovisdotio)](https://github.com/lovisdotio/cloud-lab). Start in the [interactive lab](https://cloud-lab-lovis.vercel.app/) when the user wants a visual direction. Keep the camera fixed while comparing skies so the effect of each change is visible.

## Choose one question

- **Does the silhouette suit the scene?** Compare formations with the same light. Record the chosen family and seed so another person can revisit the view.
- **Does the weather move at the right pace?** Hold the formation constant and inspect [airflow controls](https://github.com/lovisdotio/cloud-lab/blob/main/engine/README.md#inputs). Compare a stationary view with the player's usual travel speed.
- **Does the subject stay readable?** Relight the same formation at the same moment. Use [time and inspection views](https://github.com/lovisdotio/cloud-lab/blob/main/engine/README.md#time-and-inspection) to distinguish changes in shape from changes in shadow.

For a recommendation, share the chosen settings and the source link. For requested integration, follow [Cloud Lab's renderer guide](https://github.com/lovisdotio/cloud-lab/blob/main/engine/README.md#minimal-integration). Check canvas ownership, time units and tone mapping against the host game. Use the upstream renderer directly.
