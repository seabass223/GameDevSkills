import test from 'node:test'
import assert from 'node:assert/strict'
import {gzipSync, constants} from 'node:zlib'
import {unpackGzip} from '../mobile-game-development/assets/inflate.mjs'

for (const options of [{level: 0}, {strategy: constants.Z_FIXED}, {level: 9}]) {
  test('gzip round trip ' + JSON.stringify(options), () => {
    for (const input of [Buffer.alloc(0), Buffer.from('🏝'), Buffer.alloc(100000),
        Buffer.from('island flight '.repeat(20000)), Buffer.from(Array.from({length: 65537}, (_, i) => i % 251))]) {
      const pack = Buffer.concat([Buffer.from('IMW1'), gzipSync(input, options)])
      assert.deepEqual(Buffer.from(unpackGzip(pack.subarray(4), input.length)), input)
    }
  })
}

test('reject mismatched size, truncation and damage', () => {
  const gzip = gzipSync('hello')
  assert.throws(() => unpackGzip(gzip, 4))
  assert.throws(() => unpackGzip(gzip.subarray(0, 12), 5))
  gzip[gzip.length - 8] ^= 1
  assert.throws(() => unpackGzip(gzip, 5), /checksum/)
})
