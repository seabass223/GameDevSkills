---
name: fullscreen-web-games
description: Build web games that launch from the Home Screen, fill the display and work offline. Use by default when building, updating, testing or publishing a mobile or browser game, even when the user just asks to make a game or prototype. Covers Canvas, DOM, Phaser, PixiJS, Three.js, WebGL, iPhone and iPad Home Screen web apps, PWAs, mobile browser fullscreen and Safari toolbar guidance, safe areas, rotation, touch and controller handoff, keeping the screen awake, lossless gzip compression for smaller downloads and offline installs, offline play and optional game updates. Also use for requests referring to Mobile Game Viewport or the user's iOS game layout. Skip unrelated sites and explicitly desktop-only or native-only games.
---

# Fullscreen Web Games

Apply the relevant defaults throughout development, including follow-up changes. Preserve the game's style, saved progress, existing control choices and performance budget. Respect explicit constraints. For new hosted web games, plan the installable layout, input, power and offline lifecycle together. For existing games, preserve each working behavior through changes.

## Fill the mobile display

Use the TradeWinds v30 layout confirmed on the user's iPhone. Extend loading art, scenery and menu backgrounds to all four edges, behind both the status bar and home indicator where iOS permits. Keep controls, text and essential gameplay clear of cutouts and system gestures. Preserve explicit user constraints and working layouts. For an embedded game, fill its allocated container and leave the host page alone.

## Set up the page

Merge these settings into the initial HTML head or framework metadata. Keep one viewport tag. Keep the game page at 1x. Implement any intentional camera zoom inside the renderer. Preserve accessible controls and system accessibility features. Pair the translucent status bar with the installed-app CSS below. Either change alone can leave a strip at the opposite edge.

```html
<meta name="viewport" content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<link rel="manifest" href="./site.webmanifest">
```

For a hosted game, include a real manifest with the game's name, icons, valid launch URL and scope, and `"display": "standalone"`. Preserve existing app identity and deployment paths. For a single-file deliverable, keep it self-contained and omit links to missing resources. Size the game correctly on first paint. Fullscreen is an optional menu action and must never be requested automatically.

## Offer Full Screen in mobile browsers

By default, include a compact **Full Screen** action with an expand icon on the title or main menu of mobile web games. Match the game's style. Keep Start prominent, preserve space for offline status and updates, and support the game's menu inputs. Show guidance only on request. Keep the action and its hit area out of gameplay, desktop tabs and installed apps.

Determine eligibility once on the client at launch. A narrow window or touch input alone cannot identify a mobile browser. Include iPadOS in desktop browsing mode. Keep this decision separate from the live fullscreen state so entering fullscreen leaves a way to exit.

```js
function isMobileBrowserLaunch() {
  const n = navigator
  const mobile = n.userAgentData?.mobile || /Android|Mobi|iPhone|iPad|iPod/i.test(n.userAgent) ||
    (n.platform === 'MacIntel' && n.maxTouchPoints > 1)
  const installed = n.standalone || ['standalone', 'fullscreen', 'minimal-ui', 'window-controls-overlay']
    .some(mode => window.matchMedia?.('(display-mode: ' + mode + ')')?.matches)
  return Boolean(mobile && !installed)
}
```

- **Native fullscreen.** Feature-detect the API and its enabled flag. Call `requestFullscreen()` directly from the player's tap on the menu action, targeting the wrapper containing the game and HUD. Include WebKit equivalents where supported. Use the actual fullscreen element to switch to **Exit Full Screen** and call the document's exit method. Handle system exits, rejected requests and missing user activation. Offer a direct tap if a controller press cannot authorize entry.
- **iPhone Safari fallback.** If fullscreen is unavailable or denied, show a short illustrated guide in the game's menu style. Draw the Page Menu icon (small rectangle above two lines) and the More icon (•••). Guide the player to tap **Page Menu** beside the address bar, then **Hide Toolbar**, under **More** on some versions. Suggest turning sideways for landscape games when still in portrait. Safari controls the toolbar. Avoid promising automatic or permanent fullscreen.
- **Optional Home Screen guide.** Give the Safari guide a secondary action explaining **Share** from the toolbar or Page Menu, **Add to Home Screen**, **Open as Web App** if offered, then **Add**. Launch from the new icon. Keep these steps optional and omit them for unhosted files.
- **Other browsers.** If needed, direct players in iOS in-app browsers to open the link in Safari first. On other platforms give a relevant fallback, such as opening a regular browser tab. Provide **Done** and Back to return without changing game state. Never block play on fullscreen or installation.

## Separate the world from the controls

Adapt these selectors to the game. Put the world and HUD inside `#app` as siblings. Keep the loading layer alongside `#app`. Remove ancestor margins, maximum widths, safe-area padding and transforms that constrain these layers. Include these styles at first paint.

```css
html, body {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
  overscroll-behavior: none;
  touch-action: pan-y;
}
#app, #loading, #game, #hud {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
}
/* Follow the space freed by hiding browser controls. */
@media (display-mode: browser) and (any-pointer: coarse) {
  #app, #loading { height: 100dvh; }
}
@media (display-mode: standalone), (display-mode: fullscreen) {
  html, body { height: 100vh; }
  #app, #loading { position: fixed; height: auto; }
}
#app {
  --gap: clamp(14px, 2vw, 32px);
  --bottom: max(var(--gap), env(safe-area-inset-bottom, 0px));
  --left: max(var(--gap), env(safe-area-inset-left, 0px));
  --right: max(var(--gap), env(safe-area-inset-right, 0px));
  --top: max(var(--gap), env(safe-area-inset-top, 0px));
}
#game { display: block; touch-action: none; }
#hud { pointer-events: none; }
#hud button, #stick, #actions, canvas#hud.interactive { pointer-events: auto; touch-action: none; }
#stick *, #actions *, #game * { touch-action: none; }
#stick > i, #actions svg { pointer-events: none; }
#stick, #actions, #stats { position: absolute; }
#stick { left: calc(var(--left) + 12px); bottom: calc(var(--bottom) + 12px); }
#actions { right: calc(var(--right) + 7px); bottom: calc(var(--bottom) + 10px); }
#stats { top: var(--top); left: var(--left); }
```

Keep `100vh` on **both html and body** in the installed modes. iOS can initially report a viewport one status bar short. Using `100%` or `100dvh` on those roots can preserve that short height. Keep the game and loading layers pinned with `inset: 0` and automatic height as the window expands. Keep ordinary browser tabs on their available viewport. Avoid forcing `screen.height`, adding a fixed number of pixels or covering a gap with a solid color.

Apply each safe inset once to the HUD content. If the HUD canvas handles input, add the `interactive` class and use the computed safe areas for drawing and hit testing. Otherwise, let touches pass through to the game. Allow scrolling within long menus. Keep the canvas, renderer and camera at full size. For a fixed-aspect playfield, extend scenery behind it to fill spare space while preserving proportions and hit testing.

For canvas controls, resolve CSS expressions like `max()` to pixels by using the four variables as padding on a hidden, absolutely positioned measuring element inside `#app`. Read its computed padding on resize and convert to game units. Leave the game layers unpadded.

## Resize without changing the CSS footprint

- Measure the displayed game container in CSS pixels on startup. Reuse one resize routine for `ResizeObserver`, window and visual viewport resize, `fullscreenchange` (also `webkitfullscreenchange` where needed), `pageshow` and return to visibility. Handle delayed expansion on Home Screen launch, rotation and iPad split view. Recheck safe areas even when dimensions stay the same. Skip zero sizes and duplicate buffer allocations. Preserve the active game and held inputs on duplicate notifications.
- For Three.js use `renderer.setSize(w, h, false)` so CSS retains control. When the renderer handles pixel ratio, pass logical dimensions. If the game computes scaled buffer dimensions itself, keep renderer pixel ratio at 1 and apply the scale once. Preserve existing performance caps. Update the camera projection from the displayed aspect ratio and resize dependent render targets.
- For Canvas 2D, size the backing buffer separately and restore the drawing transform after resizing. For other engines, check for automatic inline canvas sizing. Map pointer coordinates from the displayed canvas bounds through the game's actual camera or logical scale.

## Prevent game DOM zoom

Never let a double tap, repeated joystick press, pinch or trackpad gesture zoom the game DOM. Cover loading, menus, gameplay and pause from first paint, in browser tabs and installed apps. For embeds, scope this to the game and leave the host viewport alone.

- Combine the viewport setting with CSS and event handling. Apply `touch-action: none` to the canvas, joystick base, thumb, action buttons and their descendants. Keep decorative elements out of hit testing. Use `pan-y` on vertical scroll containers and allow single taps on menu controls.
- With Pointer Events, cancel native `touchstart`, `touchmove` and `touchend` defaults on the play surfaces, including the invisible steering area. Use non-passive capture listeners and check `event.cancelable`. Keep pointer capture, simultaneous touches and every genuine press and release. Do not debounce inputs or cancel ordinary click-based menu taps.
- Guard against WebKit `gesturestart`, `gesturechange` and `gestureend`, multi-touch page gestures, double-click zoom and Ctrl-wheel pinch on the game document. Keep OS accessibility zoom independent. Avoid resetting viewport scale or reloading on resize.

## Handle touch and controllers

- Keep play surfaces free of text selection, long-press callouts, drag, scrolling and accidental double-tap zoom. Scope gesture suppression to the game. Track each pointer independently, capture drags and clear held inputs on release, cancellation, lost capture, blur and backgrounding.
- Where gamepads are supported, detect controllers on launch and hot plug. A button press may be needed before the browser exposes a paired controller. Handle empty slots. Keep controls usable while waiting. Respect active touches, dead zones and custom bindings.
- In controller play, hide virtual controls and their hit areas. Reflow the HUD into the available space. Keep the layout through menu taps and allow deliberate touch steering to restore it. Clear stale inputs and pause safely if the active pad drops. Keep menus and update choices accessible by controller and touch.

## Keep the screen awake during play

- On secure web origins, feature-detect the Screen Wake Lock API. Request `navigator.wakeLock.request('screen')` when entering visible active play, including controller-only play. Touch activity is unnecessary. [WebKit added Home Screen support in iOS and iPadOS 18.4](https://webkit.org/blog/16574/webkit-features-in-safari-18-4/).
- Keep one lock and at most one pending request. Release on pause, game over, exit, page hide or backgrounding. If the request resolves after play stops, release it immediately. On a release event clear only the matching lock. Reacquire when visible play resumes. Avoid per-frame requests or retry loops. The OS may deny or revoke the lock. Keep the game playable without it.

## Compress game releases by default

Use **lossless gzip packs** for new games and updates, including routine rebuilds. Add packing to the repeatable release build. Keep editable sources and fast development previews. Follow [the packing and loading recipe](references/lossless-packs.md) when implementing or changing the build. It includes the Iron Maw format and a [local fallback decoder](assets/inflate.mjs) for older browsers.

- Pack compressible engine and game code, shaders, level data, baked lighting and embedded sound data. Separate stable assets from frequently edited gameplay so small patches reuse large packs. Preserve original audio, art, resolution and game behavior. Leave already compressed media intact. Respect user size targets without introducing a fixed cap or lossy conversion.
- Ship only the smaller usable representation of each asset. Count the launcher, fallback and any encoding overhead. Keep ordinary files where packing increases size, breaks compatibility or exceeds the startup budget. Keep standalone HTML self-contained.
- Verify and decompress each needed pack once at startup or before its level loads. Keep decompression out of frame and audio callbacks. Preserve first launch without a service worker, relative asset URLs, module and worker loading, and offline recovery.
- Generate hashes and size totals from the final packed files. Cache the compressed bytes and reuse unchanged packs. Count only required transfers in an update. Exclude expanded in-memory copies from the offline total.

## Support offline play and optional releases

- For an installable game on HTTPS, keep the launcher stable and scope the service worker to the game. Serve the selected, complete local version first, including navigation. Start without a network timeout or update check blocking play. Service worker activation alone must never replace the selected game.
- On first connected launch, save the playable build. Include HTML, versioned imports, engine dependencies, icons, launch art, fonts, audio, models, levels and any runtime data. Bundle external dependencies when permitted. Keep stable application identity, scope and save keys. Keep saves independent of release caches.
- Show progress, retry and a clear ready-offline state. Confirm the launcher controls the page and verify the complete asset inventory before indicating readiness. Preserve online play if storage or service workers are unavailable. A standalone HTML file can embed its resources. Explain which features of a networked game actually require a connection.
- Show two separate sizes in the updater. Before installing, show the estimated download for this update and the total size of the resulting offline game. During the first save, updates and repairs, show bytes downloaded out of the planned download and bytes saved out of the full offline size. Keep the installed size visible after restart. Use readable B, KB, MB or GB units in a compact layout.
- Count verified, reused files toward the offline copy only. Revise the download total if a missing or damaged file must be fetched. Avoid double-counting retries or embedded files. Use the release inventory to measure the playable copy and label estimates clearly when compression or storage overhead can change actual usage. If a size is unknown, keep progress useful without inventing a total.
- Check a fresh manifest in the background, bypassing caches. Use an explicit ordered release version. Only offer an update when the manifest identifies a newer release. An offline, failed or invalid check should be silent if the current copy works. Keep the notice in menus. Make the update optional with an explicit install action and a safe continue/later choice. Never interrupt play, force a restart or silently switch on the next launch.
- Make the current version label a tappable update check. Support keyboard and controller activation where available. Check only if no check has run or the latest automatic or manual check was more than five minutes ago. Share a timestamp across checks, ignore duplicate requests in flight and give brief feedback on early taps. Keep installation and restart separate from checking.
- Once accepted, stage the new files in a separate versioned cache, verify the inventory and integrity, then switch the selected release in one write. Preserve the working copy on interruption, corruption or quota failure. Avoid mixing versions across tabs. Restart only at a safe point with consent. Limit cleanup to obsolete game caches.
- During release, regenerate the asset list and hashes after final edits. Check version consistency across the manifest, launch HTML, import map and runtime requests. Before travel, advise opening the installed icon online, waiting for readiness and testing a cold launch in airplane mode from that same icon. Storage can be cleared by the OS or user.

## Verify the result

Compare the complete release and offline byte counts before and after packing. Verify byte-for-byte recovery of every packed input. Test the deployed loader, fallback where used, startup time, peak memory where measurable, audio and gameplay. Check that a small gameplay edit reuses unchanged packs and a corrupt pack cannot replace a working install. Report measured savings and any skipped compression or untested device behavior.

Check the served head, manifest and launch URL. Inspect loading, menus, play and pause in portrait, landscape and short landscape. Compare the surface's `getBoundingClientRect()` with the viewport or allocated container on all four edges within one CSS pixel. Check scrolling, stretching, clipping and taps after rotation.

Double-tap the joystick center, edge and surrounding canvas, repeat while holding Fire, then pinch across controls. Check that `visualViewport.scale` stays at 1 where available, screen bounds and hit targets stay aligned, both taps register, release clears movement, and menus still scroll and accept taps. Repeat in Safari and the Home Screen app. Distinguish synthetic gesture tests from device checks.

Verify **Full Screen** appears only on the mobile browser main menu. Check iPhone Safari, desktop-style iPadOS, Android, a narrow touch desktop window and installed launches. Test entry, exit, denial and the illustrated fallback. Rotate with help open, dismiss it, and verify the controls still align after the toolbar changes. Check for overlaps with an update offer in short landscape.

On an iPhone or simulator, check Safari and a cold Home Screen launch before rotating. Inspect both physical edges together after the layout settles. A canvas can fill the reported viewport while iOS still reserves a strip. Repeat after rotation and resume. If the status bar setting changed, try a fresh Home Screen icon alongside the original, preserving local saves. iOS can retain launch settings from installation.

For a simulated regression check, start at 402 × 812 CSS pixels with a 62 px top inset and a 34 px bottom inset. Expand to 402 × 874 after launch with the same insets. Check that the world reaches both edges, bottom controls stay above the home indicator and taps still align. Use these numbers only as a test fixture. Distinguish simulated results from device verification. Treat `black-translucent` as a legacy compatibility setting whose behavior varies by iOS version.

Exercise a controller-only session, disconnect and touch recovery. Check lock acquisition, denial, late completion, pause, background and resume. Test cold launch with the network disabled, unchanged and newer manifests, deferring an update through relaunch, failed downloads, successful opt-in and save continuity. Check the byte counts on a fresh install, a small update that reuses large files, a repair and an offline restart. Test rapid version taps, a tap at exactly five minutes and another just after. Only the last should request a new manifest after a check. Confirm no unexpected network dependency in actual gameplay. State what was simulated and what was verified on hardware.
