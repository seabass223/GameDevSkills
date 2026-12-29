// SPDX-License-Identifier: Apache-2.0
// RFC 1951 decoder for verified, single-member packs with a fixed gzip header.
function tree(lengths) {
  const levels = Array.from({length: 16}, () => new Map())
  let code = 0
  for (let width = 1; width <= 15; width++) {
    code *= 2
    lengths.forEach((bits, symbol) => {
      if (bits === width) levels[width].set(code++, symbol)
    })
    if (code > 2 ** width) throw Error('Oversubscribed Huffman tree')
  }
  return levels
}

const fixed = tree(Array.from({length: 288}, (_, i) =>
  i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8))
const distances = tree(Array(32).fill(5))
const order = [16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]
const lengths = [3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258]

export function unpackGzip(bytes, rawSize) {
  if (bytes.length < 20 || bytes[0] !== 31 || bytes[1] !== 139 ||
      bytes[2] !== 8 || bytes[3] !== 0) throw Error('Unsupported gzip header')
  const end = bytes.length - 8
  const trailer = new DataView(bytes.buffer, bytes.byteOffset + end, 8)
  if (trailer.getUint32(4, true) !== rawSize) throw Error('Wrong output size')
  const output = new Uint8Array(rawSize)
  let bit = 80, pos = 0
  function read(count) {
    if (bit + count > end * 8) throw Error('Truncated block')
    let value = 0
    for (let i = 0; i < count; i++, bit++) {
      value |= ((bytes[Math.floor(bit / 8)] >> (bit % 8)) & 1) << i
    }
    return value
  }
  function symbol(levels) {
    let code = 0
    for (let width = 1; width <= 15; width++) {
      code = 2 * code + read(1)
      const value = levels[width].get(code)
      if (value !== undefined) return value
    }
    throw Error('Invalid Huffman code')
  }
  function dynamic() {
    const n = read(5) + 257, m = read(5) + 1, k = read(4) + 4
    const widths = Array(19).fill(0)
    for (let i = 0; i < k; i++) widths[order[i]] = read(3)
    const codes = tree(widths), sizes = []
    while (sizes.length < n + m) {
      const s = symbol(codes)
      if (s < 16) sizes.push(s)
      else {
        if (s === 16 && !sizes.length) throw Error('Missing previous length')
        const repeats = s === 16 ? 3 + read(2) : s === 17 ? 3 + read(3) : 11 + read(7)
        sizes.push(...Array(repeats).fill(s === 16 ? sizes[sizes.length - 1] : 0))
      }
    }
    if (sizes.length !== n + m || !sizes[256] || n > 286) throw Error('Invalid code lengths')
    return [tree(sizes.slice(0, n)), tree(sizes.slice(n))]
  }
  function put(byte) {
    if (pos >= rawSize) throw Error('Output overflow')
    output[pos++] = byte
  }
  let last
  do {
    last = read(1)
    const type = read(2)
    if (type === 3) throw Error('Reserved block type')
    if (!type) {
      bit = Math.ceil(bit / 8) * 8
      const size = read(16)
      if ((size ^ read(16)) !== 65535) throw Error('Invalid stored block')
      for (let i = 0; i < size; i++) put(read(8))
      continue
    }
    const [lit, dist] = type === 1 ? [fixed, distances] : dynamic()
    while (true) {
      const s = symbol(lit)
      if (s === 256) break
      if (s < 256) { put(s); continue }
      if (s > 285) throw Error('Invalid length')
      const extra = s === 285 ? 0 : Math.max(0, Math.floor((s - 261) / 4))
      const count = lengths[s - 257] + read(extra)
      const d = symbol(dist)
      if (d > 29) throw Error('Invalid distance')
      const shift = (d >> 1) - 1
      const back = d < 4 ? d + 1 : 1 + ((2 + (d & 1)) << shift) + read(shift)
      if (back > pos) throw Error('Invalid back reference')
      // A run can overlap its source.
      for (let i = 0; i < count; i++) put(output[pos - back])
    }
  } while (!last)
  if (pos !== rawSize || Math.ceil(bit / 8) !== end) throw Error('Incomplete pack')
  let crc = -1
  for (const byte of output) {
    crc ^= byte
    for (let j = 0; j < 8; j++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0)
  }
  if ((~crc >>> 0) !== trailer.getUint32(0, true)) throw Error('Invalid gzip checksum')
  return output
}
