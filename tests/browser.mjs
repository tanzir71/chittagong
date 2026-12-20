import { chromium, firefox, webkit } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
const types = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.html': 'text/html',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
}
const server = createServer(async (req, res) => {
  const file = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).slice(1)
  if (!file.startsWith('docs/') || file.includes('..')) {
    res.writeHead(404).end()
    return
  }
  const name = file === 'docs/' ? file + 'index.html' : file
  try {
    const data = await readFile(name)
    res.writeHead(200, {
      'content-type': types[path.extname(name)] || 'application/octet-stream',
      'content-length': data.length,
    })
    res.end(data)
  } catch {
    res.writeHead(404).end()
  }
})
await new Promise((r) => server.listen(0, '127.0.0.1', r))
const url = process.env.GAME_URL || 'http://127.0.0.1:' + server.address().port + '/docs/'
const out = 'test-results/'
await mkdir(out, { recursive: true })
const delay = (t) => new Promise((r) => setTimeout(r, t))
async function session(engine, phone, channel, blocked = false, stages = false) {
  const id = (channel || engine.name()) + (phone ? '-phone' : '') + (blocked ? '-blocked' : '')
  const opts =
    engine === chromium
      ? { args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'], channel }
      : engine === firefox
        ? { firefoxUserPrefs: { 'webgl.force-enabled': true } }
        : {}
  const browser = await engine.launch(opts)
  try {
    const ctx = await browser.newContext({
      viewport: phone ? { width: 844, height: 390 } : { width: 1440, height: 810 },
      hasTouch: phone,
      isMobile: phone && engine !== firefox,
    })
    if (blocked)
      await ctx.addInitScript(() =>
        Object.defineProperty(window, 'localStorage', {
          get() {
            throw Error('disabled')
          },
        }),
      )
    if (process.env.REPORT)
      await ctx.addInitScript(() => {
        const proto = WebGL2RenderingContext.prototype
        let calls = 0,
          tri = 0
        window.samples = []
        for (const key of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) {
          const fn = proto[key]
          proto[key] = function (...args) {
            const n = key.includes('Elements') ? args[1] : args[2]
            const instances = key.endsWith('Instanced') ? args.at(-1) : 1
            calls++
            if (args[0] === this.TRIANGLES) tri += (n * instances) / 3
            return fn.apply(this, args)
          }
        }
        function sample(t) {
          if (calls) window.samples.push({ calls, tri, t })
          calls = tri = 0
          requestAnimationFrame(sample)
        }
        requestAnimationFrame(sample)
      })
    const page = await ctx.newPage(),
      errors = []
    const report = async (name) => {
      if (!process.env.REPORT) return
      const frames = await page.evaluate(() => window.samples.splice(0))
      if (frames.length)
        console.log(
          id,
          name,
          'frames',
          frames.length,
          'peak calls',
          Math.max(...frames.map((f) => f.calls)),
          'peak tris',
          Math.max(...frames.map((f) => f.tri)),
          'last frame',
          frames.at(-1),
        )
    }
    page.on('pageerror', (e) => {
      errors.push(String(e))
      console.error(id, e.message)
    })
    page.on('console', (e) => {
      if (e.type() === 'error') {
        errors.push(e.text())
        console.error(id, e.text().slice(0, 200))
      }
    })
    page.setDefaultTimeout(90000)
    const btn = (name) => page.getByRole('button', { name, exact: typeof name === 'string' })
    const hit = async (name) => {
      const el = btn(name)
      await (phone ? el.tap() : el.click())
      await mark()
    }
    const mark = async () =>
      assert.equal(
        await page.locator('a.mark').evaluate((a) => {
          const b = a.getBoundingClientRect()
          return document.elementFromPoint(b.x + b.width / 2, b.y + 4) === a
        }),
        true,
      )
    const shot = async (name) =>
      process.env.PICTURES ? page.screenshot({ path: out + id + '-' + name + '.png', timeout: 90000 }) : null
    await page.goto(url)
    await page.waitForFunction(
      () => document.body.innerText.includes('New run') || document.body.innerText.includes('could not open'),
    )
    if (await page.getByText(/could not open/).count()) throw Error('WebGL or asset loading unavailable')
    await btn('New run').waitFor()
    await shot('title')
    if (stages) {
      const { checkpoints } = await import('./stages.mjs')
      const states = await checkpoints()
      assert.equal(states.size, 12)
      const last = states.get('sail')
      states.delete('sail')
      states.set('sail', last)
      await page.evaluate(() => navigator.serviceWorker.ready)
      for (const [stage, body] of states) {
        if (await btn('Pause').count()) {
          await hit('Pause')
          await hit('Return to title')
        }
        await page.evaluate((value) => {
          localStorage.removeItem('high-water.ctg-port.run.b')
          localStorage.setItem('high-water.ctg-port.run.a', value)
        }, body)
        await page.reload()
        await hit(/^Resume ·/)
        await btn('Pause').waitFor()
        await page.evaluate(
          () =>
            new Promise((done) => {
              let n = 0
              function frame() {
                if (++n > 12) done()
                else requestAnimationFrame(frame)
              }
              frame()
            }),
        )
        await mark()
        await report(stage)
        const text = await page.locator('#port').innerText()
        assert.doesNotMatch(text, /undefined|NaN/)
        const actual = (await snapshot(page)).port.run
        const expected = JSON.parse(JSON.parse(body).body).port.run
        assert.equal(actual.job.id, expected.job.id)
        assert.equal(actual.stage, expected.stage)
        await shot('stage-' + stage)
        console.log(stage, 'ready')
        if (stage === 'sail') {
          await hit('Pause')
          await hit('Give up this job')
          await btn('Save share card').waitFor()
          const [dl] = await Promise.all([page.waitForEvent('download'), hit('Save share card')])
          await dl.saveAs(out + 'share.png')
          const png = await readFile(out + 'share.png')
          assert.equal(png.readUInt32BE(16), 1200)
          assert.equal(png.readUInt32BE(20), 630)
          console.log('third punch, run ended and share PNG saved')
        }
        assert.deepEqual(errors, [])
      }
      return
    }
    if (blocked) await page.getByText(/Can’t save/).waitFor()
    await hit('New run')
    await page.getByLabel('Seed').fill('joar-2480')
    await hit('Start at Gate 1')
    await btn('J · Jobs').waitFor()
    if (process.env.REPORT) {
      const bytes = await page.evaluate(() =>
        performance.getEntriesByType('resource').reduce((t, k) => t + k.encodedBodySize, 0),
      )
      console.log(id, 'initial page resources', bytes, 'bytes')
    }
    const start = Date.now()
    await shot('gate')
    await report('gate')
    await hit('B · Bicycle')
    if (phone) {
      const stick = page.locator('.stick'),
        box = await stick.boundingBox()
      await page.mouse.move(box.x + 55, box.y + 54)
      await page.mouse.down()
      await page.mouse.move(box.x + 55, box.y + 95)
      await delay(1200)
      await page.mouse.up()
    } else {
      await page.keyboard.down('s')
      await delay(1200)
      await page.keyboard.up('s')
    }
    await hit('J · Jobs')
    await btn('Take job 1').waitFor()
    await shot('board')
    await report('bike')
    if (blocked || channel || engine !== chromium) {
      assert.deepEqual(errors, [])
      console.log(id, 'opened, played, reached board')
      return
    }
    await hit('Take job 1')
    await hit('Port bus · 8 s')
    await btn('Open').waitFor()
    await hit('Auto')
    await shot('deck')
    await delay(Math.max(0, 60000 - (Date.now() - start)))
    await report('work')
    await hit('Pause')
    await btn('Resume').waitFor()
    const before = await snapshot(page)
    assert.equal(before.port.run.job.type, 'lash')
    assert.ok(before.port.run.sim.t > 0)
    await page.reload()
    await hit(/^Resume ·/)
    // The host checkpoints the restored shift synchronously. Compare that save before Auto can walk another stack.
    const restored = await snapshot(page)
    assert.deepEqual(restored.port.safePose, before.port.safePose)
    assert.deepEqual(restored.port.run.sim, before.port.run.sim)
    await btn('Stop auto').waitFor()
    await hit('Pause')
    const after = await snapshot(page)
    for (const k of ['stage', 'score', 'seed']) assert.equal(before.port.run[k], after.port.run[k])
    assert.equal(before.port.run.job.id, after.port.run.job.id)

    assert.ok(after.port.run.sim.t >= before.port.run.sim.t)
    await page.evaluate(() => navigator.serviceWorker.ready)
    await ctx.setOffline(true)
    await page.reload()
    await hit(/^Resume ·/)
    await btn('Stop auto').waitFor()
    await mark()
    assert.deepEqual(errors, [])
    console.log(
      id,
      '60 s, deck resumed offline, score',
      before.port.run.score,
      'save bytes',
      JSON.stringify(before.port).length,
    )
  } catch (e) {
    console.error(id, e.message.slice(0, 600))
    process.exitCode = 1
  } finally {
    await browser.close()
  }
}
async function snapshot(page) {
  return page.evaluate(() =>
    JSON.parse(
      ['a', 'b']
        .map((k) => JSON.parse(localStorage.getItem('high-water.ctg-port.run.' + k)))
        .filter(Boolean)
        .sort((a, b) => b.n - a.n)[0].body,
    ),
  )
}
try {
  const modes = process.argv.slice(2)
  const tests = {
    stages: [chromium, true, undefined, false, true],
    desktop: [chromium, false],
    phone: [chromium, true],
    blocked: [chromium, false, undefined, true],
    firefox: [firefox, false],
    webkit: [webkit, true],
    edge: [chromium, false, 'msedge'],
    chrome: [chromium, false, 'chrome'],
  }
  const names = modes.length ? modes : Object.keys(tests).filter((k) => k !== 'stages')
  for (let n = 0; n < names.length; n++)
    await Promise.all(
      names.slice(n, n + 1).map((k) =>
        session(...tests[k]).catch((e) => {
          console.error(k, e.message)
          process.exitCode = 1
        }),
      ),
    )
} finally {
  server.close()
}
