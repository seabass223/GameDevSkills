// Optional maintainer check. Run with Node, Playwright and local Chrome.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const {pathToFileURL} = require('node:url')
const {chromium} = require('playwright')

const root = path.resolve(__dirname, '..')
const assets = path.join(root, 'assets')

// Run inside the real preview so the exported files and the GL bindings are tested together.
function checkFrames() {
  function pixels(m, time, scale, relief) {
    render(m, time, scale, relief)
    const data = new Uint8Array(canvas.width * canvas.height * 4)
    gl.readPixels(0, 0, canvas.width, canvas.height, gl.RGBA, gl.UNSIGNED_BYTE, data)
    if (gl.getError() !== gl.NO_ERROR) throw Error(m.name + ' failed to render')
    return data
  }
  for (const [width, height] of [[192,260], [320,172]]) {
    canvas.width = width
    canvas.height = height
    for (const m of materials) {
      const original = pixels(m, 0, 1, 1)
      const changed = next => original.some((v, i) => v !== next[i])
      if (new Set(original).size < 50) throw Error(m.name + ' has little color variation')
      if (!changed(pixels(m, 2, 1, 1))) throw Error(m.name + ' time has no effect')
      if (!changed(pixels(m, 0, .5, 1))) throw Error(m.name + ' scale has no effect')
      if (!changed(pixels(m, 0, 1, 0))) throw Error(m.name + ' relief has no effect')
      if (changed(pixels(m, 0, 1, 1))) throw Error(m.name + ' reset changed the still')
    }
  }
  resize()
}

function catalog() {
  const sheet = document.createElement('canvas')
  sheet.width = 1600
  sheet.height = 1000
  const ctx = sheet.getContext('2d')
  ctx.fillStyle = '#f7f6f1'
  ctx.fillRect(0, 0, sheet.width, sheet.height)
  canvas.width = 308
  canvas.height = 488
  materials.forEach((m, i) => {
    render(m, 0, 1, 1)
    const x = (i % 5) * 320 + 6
    const y = Math.floor(i / 5) * 500 + 6
    ctx.save()
    ctx.beginPath()
    ctx.roundRect(x, y, canvas.width, canvas.height, 12)
    ctx.clip()
    ctx.drawImage(canvas, x, y)
    ctx.restore()
  })
  return sheet.toDataURL('image/webp', .94)
}

async function main() {
  const files = fs.readdirSync(assets).filter(f => f.endsWith('.frag')).sort()
  assert.equal(files.length, 10)
  const browser = await chromium.launch({channel: 'chrome', args: ['--enable-unsafe-swiftshader']})
  try {
    const page = await browser.newPage()
    await page.goto(pathToFileURL(path.join(root, 'preview.html')).href)
    await page.locator('#files').setInputFiles(files.map(f => path.join(assets, f)))
    await page.locator('main').waitFor({timeout: 10000}).catch(async () => {
      throw Error(await page.locator('#notice').textContent())
    })
    await page.evaluate(checkFrames)
    for (const [i, file] of files.entries()) {
      await page.locator('#swatches button').nth(i).click()
      const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#source').click()])
      assert.equal(download.suggestedFilename(), file)
      assert.deepEqual(fs.readFileSync(await download.path()), fs.readFileSync(path.join(assets, file)))
    }
    if (process.argv.includes('--catalog')) {
      const data = await page.evaluate(catalog)
      assert.match(data, /^data:image\/webp;base64,/)
      fs.writeFileSync(path.join(root, 'glass.webp'), Buffer.from(data.split(',')[1], 'base64'))
    }
    console.log('All ten shaders passed portrait, landscape, uniform, reset and source download checks.')
  } finally {
    await browser.close()
  }
}

main().catch(error => {
  console.error(error)
  process.exitCode = 1
})
