---
name: manifest-offline-cache
description: Add, update or verify a web game's Home Screen manifest, service worker offline cache and player-controlled release updates. Use when requested or accepted, including for offline launch failures and stale cached builds.
---

# Manifest and Offline Cache

Follow the requested scope. For a manifest-only request, stop after verifying installation and launch. Preserve existing layout, input, asset formats and save data. For a standalone HTML file, embed required resources and omit external manifest and worker links.

## Configure Home Screen launch

For a hosted game, include a real manifest with the game's name, icons, valid launch URL and scope, and `"display": "standalone"`. Preserve existing app identity and deployment paths. Link it once in the served head, for example `<link rel="manifest" href="./site.webmanifest">`. Verify the served manifest, icons and launch URL under the actual deployment path.

## Support offline play and optional releases

Keep the web app manifest separate from the release manifest. The release manifest lists an ordered version and each required file's URL, byte size and integrity hash. For compressed packs, cache and count the distributed bytes once, including any required fallback decoder. Exclude expanded in-memory copies.

- For an installable game on HTTPS, keep the launcher stable and scope the service worker to the game. Serve the selected, complete local version first, including navigation. Start without a network timeout or update check blocking play. Service worker activation alone must never replace the selected game.
- On first connected launch, save the playable build. Include HTML, versioned imports, engine dependencies, icons, launch art, fonts, audio, models, levels and any runtime data. Bundle external dependencies when permitted. Keep stable application identity, scope and save keys. Keep saves independent of release caches.
- Show progress, retry and a clear ready-offline state. Confirm the launcher controls the page and verify the complete asset inventory before indicating readiness. Preserve online play if storage or service workers are unavailable. Explain which features of a networked game actually require a connection.
- Show two separate sizes in the updater. Before installing, show the estimated download for this update and the total size of the resulting offline game. During the first save, updates and repairs, show bytes downloaded out of the planned download and bytes saved out of the full offline size. Keep the installed size visible after restart. Use readable B, KB, MB or GB units in a compact layout.
- Count verified, reused files toward the offline copy only. Revise the download total if a missing or damaged file must be fetched. Avoid double-counting retries or embedded files. Use the release inventory to measure the playable copy and label estimates clearly when compression or storage overhead can change actual usage. If a size is unknown, keep progress useful without inventing a total.
- Check a fresh release manifest in the background, bypassing caches. Use an explicit ordered release version. Only offer an update when the manifest identifies a newer release. An offline, failed or invalid check should be silent if the current copy works. Keep the notice in menus. Make the update optional with an explicit install action and a safe continue/later choice. Never interrupt play, force a restart or silently switch on the next launch.
- Make the current version label a tappable update check. Support keyboard and controller activation where available. Check only if no check has run or the latest automatic or manual check was more than five minutes ago. Share a timestamp across checks, ignore duplicate requests in flight and give brief feedback on early taps. Keep installation and restart separate from checking.
- Once accepted, stage the new files in a separate versioned cache, verify the inventory and integrity, then switch the selected release in one write. Preserve the working copy on interruption, corruption or quota failure. Avoid mixing versions across tabs. Restart only at a safe point with consent. Limit cleanup to obsolete game caches.
- During release, regenerate the asset list and hashes after final edits. Check version consistency across the manifest, launch HTML, import map and runtime requests. Before travel, advise opening the installed icon online, waiting for readiness and testing a cold launch in airplane mode from that same icon. Storage can be cleared by the OS or user.

## Verify the result

For packed builds, compare offline sizes before and after packing and verify a corrupt pack cannot replace a working install. Test cold launch with the network disabled, unchanged and newer manifests, deferring an update through relaunch, failed downloads, successful opt-in and save continuity. Check the byte counts on a fresh install, a small update that reuses large files, a repair and an offline restart. Test rapid version taps, a tap at exactly five minutes and another just after. Only the last should request a new manifest after a check. Confirm no unexpected network dependency in actual gameplay. State what was simulated and what was verified on hardware.
