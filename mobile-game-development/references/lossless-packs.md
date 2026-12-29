# Lossless release packs

Use the Iron Maw v58 approach for offline games. For example, put the engine, level data and gameplay in separate packs so a movement change only replaces the gameplay pack and small release metadata. Choose boundaries by what loads together and what changes together. Reuse the project's existing build tools.

## Build

Run after bundling and asset generation, before writing the offline inventory. Pass the exact bytes of one bundle or data file to this Node helper. For a group of UTF-8 modules, serialize a map of relative paths to source strings in stable path order. Keep version numbers and timestamps out of unchanged payloads. Keep binary data binary.

```js
import {createHash} from 'node:crypto'
import {gzipSync, gunzipSync} from 'node:zlib'

export function pack(input) {
  const raw = Buffer.from(input)
  const gzip = gzipSync(raw, {level: 9})
  if (!gunzipSync(gzip).equals(raw)) throw Error('Pack round trip failed')
  const bytes = Buffer.concat([Buffer.from('IMW1'), gzip])
  const sha256 = createHash('sha256').update(bytes).digest('hex')
  return {bytes, size: bytes.length, rawSize: raw.length, sha256}
}
```

Write the returned bytes as a static `.bin` asset. Put its path, packed size and SHA-256 in the release inventory. Give the launcher the same information plus the original size through a table pinned to that release. Keep existing manifest schemas compatible. The four-byte prefix distinguishes the pack from a bare gzip stream. Serve as binary without declaring its inner gzip as HTTP Content-Encoding. Never depend on transfer compression to shrink the offline copy.

## Load

Run this from the ordinary same-origin launcher. Provide the release's asset root URL and trusted entry. Use the game's existing integrity checks where equivalent. For older browsers, copy the bundled `assets/inflate.mjs` beside the launcher and include it in the verified offline inventory. It handles the fixed gzip header produced above. If all targets support native decompression, omit the fallback import and file.

```js
export async function unpack(entry, root) {
  const res = await fetch(new URL(entry.path, root))
  if (!res.ok) throw Error('Missing ' + entry.path)
  const bytes = new Uint8Array(await res.arrayBuffer())
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))
  const hash = Array.from(digest, b => b.toString(16).padStart(2, '0')).join('')
  if (bytes.length !== entry.size || hash !== entry.sha256 ||
      String.fromCharCode(...bytes.subarray(0, 4)) !== 'IMW1') {
    throw Error('Invalid ' + entry.path)
  }
  const gzip = bytes.subarray(4)
  let raw
  if (typeof DecompressionStream === 'function') {
    const stream = new Blob([gzip]).stream().pipeThrough(new DecompressionStream('gzip'))
    raw = new Uint8Array(await new Response(stream).arrayBuffer())
  } else {
    const {unpackGzip} = await import('./inflate.mjs')
    raw = unpackGzip(gzip, entry.rawSize)
  }
  if (raw.length !== entry.rawSize) throw Error('Incomplete ' + entry.path)
  return raw
}
```

- For data, pass the bytes to the existing loader. Decode UTF-8 with a fatal TextDecoder where appropriate. For a self-contained ES bundle, import a verified JavaScript Blob URL if policy permits. Use the bundler or a module parser for dependency graphs. Preserve shared module identity, re-exports, cycles, dynamic imports, asset paths and worker entry points. Resolve relative assets against their original URL. Keep blob URLs alive until consumers finish.
- Keep the service worker, installer and recovery UI directly loadable. If a target blocks blob modules, keep normal script URLs and compress compatible data or serve verified unpacked modules through an existing worker with a working first visit. Preserve the site's security policy. For standalone HTML, embed packs and the decoder, count encoding overhead and avoid external fetches.
- Cache the packed files only. Discard temporary buffers after loading. On failure, preserve the last working release and offer retry or repair. Verify native and fallback decoding, an interrupted update, a damaged pack, and cold offline startup before shipping.
