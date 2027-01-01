'use strict'

const materials = [
  ['Reeded', 'Vertical lenses pull a coral glow through bands of midnight blue.'],
  ['Frosted', 'Fine, stationary grain softens the boundary between blue light and peach.'],
  ['Hammered', 'Uneven dimples catch a moving pool of light beneath an icy surface.'],
  ['Block', 'Rounded tiles bend a line of sunlight at their thick edges.'],
  ['Prism', 'Angled faces split the warm light into a field of amber diamonds.'],
  ['Fishscale', 'Overlapping arcs carry a gold reflection across green glass.'],
  ['Bullseye', 'Concentric ridges gather the light into rings around an off-center lens.'],
  ['Wave', 'Curved ribs bend a ribbon of magenta and apricot as it drifts.'],
  ['Rain', 'Slender rivulets slide over an out-of-focus evening glow.'],
  ['Crackle', 'A cool light breaks into sharp fragments along irregular seams.']
].map(([name, description], i) => {
  const number = String(i + 1).padStart(2, '0')
  return {name, description, number, file: number + '-' + name.toLowerCase() + '.frag'}
})
const $ = selector => document.querySelector(selector)
const canvas = $('#glass')
const gl = canvas.getContext('webgl2', {alpha: false, antialias: false})
const scale = $('#scale'), relief = $('#relief'), motion = $('#motion')
let current = 0, seconds = 0, last = 0, playing = false, frame

function compile(type, text, label) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, text)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw Error(label + '\n' + gl.getShaderInfoLog(shader))
  }
  return shader
}

function link(vertex, material) {
  const fragment = compile(gl.FRAGMENT_SHADER, material.text, material.file)
  const program = gl.createProgram()
  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)
  gl.deleteShader(fragment)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw Error(material.file + '\n' + gl.getProgramInfoLog(program))
  }
  material.program = program
  for (const key of ['uResolution','uTime','uScale','uRelief']) {
    material[key] = gl.getUniformLocation(program, key)
  }
}

function render(m, time, size, depth) {
  gl.viewport(0, 0, canvas.width, canvas.height)
  gl.useProgram(m.program)
  gl.uniform2f(m.uResolution, canvas.width, canvas.height)
  gl.uniform1f(m.uTime, time)
  gl.uniform1f(m.uScale, size)
  gl.uniform1f(m.uRelief, depth)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
}

function draw() {
  render(materials[current], seconds, scale.valueAsNumber, relief.valueAsNumber)
}

function resize() {
  const ratio = Math.min(2, devicePixelRatio)
  canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio))
  canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio))
  $('#resolution').textContent = canvas.width + ' × ' + canvas.height
  draw()
}

function select(index) {
  current = (index + materials.length) % materials.length
  const m = materials[current]
  $('#title').textContent = m.name
  $('#number').textContent = m.number + ' / ' + materials.length
  $('#description').textContent = m.description
  canvas.setAttribute('aria-label', m.name + ' glass. ' + m.description)
  for (const item of materials) item.button.setAttribute('aria-pressed', item === m)
  const source = $('#source')
  if (source.href.startsWith('blob:')) URL.revokeObjectURL(source.href)
  source.href = URL.createObjectURL(new Blob([m.text], {type: 'text/plain'}))
  source.download = m.file
  resize()
}

function updateControls() {
  $('output[for=scale]').textContent = scale.valueAsNumber.toFixed(2) + '×'
  $('output[for=relief]').textContent = Math.round(relief.valueAsNumber * 100) + '%'
  draw()
}

function tick(now) {
  seconds += Math.min(.08, (now - last) / 1000)
  last = now
  draw()
  frame = requestAnimationFrame(tick)
}

function setMotion(on) {
  cancelAnimationFrame(frame)
  playing = on
  motion.setAttribute('aria-pressed', on)
  motion.textContent = on ? 'Pause' : 'Animate'
  last = performance.now()
  if (on) frame = requestAnimationFrame(tick)
}

function start() {
  const vertex = compile(gl.VERTEX_SHADER, `#version 300 es
    void main() {
      vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
      gl_Position = vec4(p, 0.0, 1.0);
    }`, 'Screen triangle')
  for (const m of materials) link(vertex, m)
  gl.deleteShader(vertex)
  // Reuse one WebGL context. Only the selected material animates.
  canvas.width = 240
  canvas.height = 204
  materials.forEach((m, index) => {
    const button = document.createElement('button')
    const sample = document.createElement('canvas')
    sample.width = canvas.width
    sample.height = canvas.height
    render(m, 0, 1, 1)
    sample.getContext('2d').drawImage(canvas, 0, 0)
    button.append(sample, m.name)
    button.onclick = () => select(index)
    $('#swatches').append(button)
    m.button = button
  })
  $('#files').hidden = $('#notice').hidden = $('#catalog').hidden = true
  $('main').hidden = false
  select(0)
  updateControls()
  new ResizeObserver(resize).observe(canvas)
  $('#prev').onclick = () => select(current - 1)
  $('#next').onclick = () => select(current + 1)
  scale.oninput = relief.oninput = updateControls
  motion.onclick = () => setMotion(!playing)
  $('#reset').onclick = () => {
    seconds = 0
    scale.value = relief.value = 1
    setMotion(false)
    updateControls()
  }
  $('#save').onclick = () => {
    draw()
    const link = document.createElement('a')
    link.download = materials[current].file.replace('.frag','.png')
    link.href = canvas.toDataURL('image/png')
    link.click()
  }
}

function notify(message) {
  $('#notice').textContent = message
  $('#notice').hidden = $('#catalog').hidden = false
}

// Opening a local page directly requires a file selection in most browsers.
async function load(files) {
  try {
    const texts = await Promise.all(materials.map(async m => {
      if (files) {
        const file = files.find(f => f.name === m.file)
        if (!file) throw Error('Missing ' + m.file + '. Choose all ten .frag files together.')
        return file.text()
      }
      const response = await fetch('assets/' + m.file)
      if (!response.ok) throw Error('Cannot read ' + m.file)
      return response.text()
    }))
    materials.forEach((m, i) => { m.text = texts[i] })
    start()
  } catch (error) {
    notify(error.message)
    $('#files').hidden = false
  }
}

if (!gl) {
  notify('WebGL 2 is unavailable. Here are still frames of the ten shaders.')
} else {
  $('#files').onchange = e => load([...e.target.files])
  if (location.protocol === 'file:') {
    notify('Choose all ten .frag files from the assets folder to run this preview locally.')
    $('#files').hidden = false
  } else {
    load()
  }
}
