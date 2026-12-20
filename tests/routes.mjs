import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { openWorld } from '../src/district/world/world.js'
import { tideLevel } from '../src/district/jobs/clock.ts'
import { MOVE } from '../src/district/tuning.ts'
import { canEnter, player } from '../src/district/sim/motion.ts'
import { focus } from '../src/district/sim/focus.ts'
const w = await openWorld({ url: (f) => 'data:;base64,' + readFileSync('public/' + f).toString('base64') })
const roads = JSON.parse(readFileSync('public/ctg-port/world/routes.json', 'utf8')).road
const routes = w.port.lanes.filter((l) => l.c === 'quay').map(({ p }) => ['Quay', p, 'bike', MOVE.rideViewM])
for (const [i, name] of [
  'Gate to rail',
  'Gate to ghat',
  'Mess road',
  'Off-dock yard',
  'Shah Amanat Bridge',
].entries()) {
  const k = ['0-4', '0-5', '2-6', '2-7', '8-9'][i]
  if (roads[k]) routes.push([name, roads[k], 'foot', MOVE.footViewM])
}
routes.push(
  ['Sadarghat', w.place('sadarghat').crossing.p, 'sampan', MOVE.waterViewM],
  ['Ship channel', w.channel.p, 'lighter', MOVE.waterViewM],
)
assert.equal(routes.length, 10)
for (const [name, points, mode, view] of routes) {
  const line = [0]
  for (let i = 1; i < points.length; i++)
    line.push(line[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]))
  let hit = 0,
    count = 0,
    r,
    cx = -999,
    cz = -999
  const boat = mode === 'sampan' || mode === 'lighter'
  const person = player()
  if (boat) person.mode = mode
  // 300 seconds per route. One projected grid sample per second.
  for (let t = 0; t < 300; t++) {
    const length = line.at(-1),
      walk = (t * (mode === 'foot' ? 3.8 : boat ? 4.2 : 6)) % (length * 2),
      along = Math.min(walk, 2 * length - walk)
    let i = 1
    while (line[i] < along) i++
    const f = (along - line[i - 1]) / (line[i] - line[i - 1])
    const x = points[i][0] * f + points[i - 1][0] * (1 - f),
      z = points[i][1] * f + points[i - 1][1] * (1 - f)
    const level = tideLevel(t, 0.25)
    if (Math.hypot(cx - x, cz - z) > 220) {
      cx = x
      cz = z
      r = await w.region(x, z, 490, level)
    }
    const a = focus(r, x, z, mode, view, level)
    for (let v = 0; v < 12; v++)
      for (let u = 0; u < 16; u++) {
        const across = ((((u + 0.5) / 16 - 0.5) * view * 16) / 9) * Math.SQRT1_2
        const ahead = ((v + 0.5) / 12 - 0.5) * view * Math.sqrt(1.5)
        const px = a.x + across + ahead,
          pz = a.z - across + ahead
        if (canEnter(w, r, person, px, pz, level)) hit++
        count++
      }
  }
  console.log(name, mode, Math.round((1000 * hit) / count) / 10 + '%')
  if (hit / count < 0.7) process.exitCode = 1
}
const g = w.port.terminals[0].quay
const quayM = Math.hypot(g[0][0] - g[1][0], g[0][1] - g[1][1])
console.log('GCB quay', quayM.toFixed(1), 'm')
assert.ok(Math.abs(quayM - 2300) < 50)
for (const term of w.port.terminals) {
  const b = w.port.berths.filter((b) => b.term === term.key)
  const boat = b[Math.floor(b.length / 2)],
    x = (boat.a[0] + boat.b[0]) / 2,
    z = (boat.a[1] + boat.b[1]) / 2
  const r = await w.region(x, z, 950, 0.5)
  let k = 20
  while (k < 1000 && r.edge(x + boat.out[0] * k, z + boat.out[1] * k) > 0) k++
  assert.ok(k >= 500 && k <= 700)
  console.log(term.key, 'width on centre berth normal', k, 'm')
}
