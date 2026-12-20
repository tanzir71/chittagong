// node test.mjs [public/ctg-port/world folder]   Bots play thousands of shifts and every promise in the handover is checked.
// Run it while writing the handover; Codex runs it only in the last milestone. It reads the real baked map.
import fs from 'fs'
import zlib from 'zlib'
import path from 'path'
import { heatAt, TWISTS, TYPES } from '../src/district/jobs/generator.ts'
import { newRun, offersFor, act, summary, can, dueAmount } from '../src/district/jobs/run.ts'
import { makeSaves } from '../src/district/jobs/save.ts'
import { makeRng } from '../src/district/jobs/rng.ts'
import { LIMITS, SAVE, SEASONS, STORM, TICKETS } from '../src/district/tuning.ts'
import { sitesFrom } from '../src/district/jobs/sites.ts'
import { TITLE, LINE, STAGE } from '../src/district/ui/text.en.ts'
import { tideAt, nextHigh, nextLow, seasonAt } from '../src/district/jobs/clock.ts'
import { newYard, result as yardResult } from '../src/district/sim/stack.ts'
import { newHook, result as hookResult, secPerMove } from '../src/district/sim/hook.ts'
import {
  newDeck,
  advance as deckAdvance,
  openAt,
  craneNext,
  gangPick,
  result as deckResult,
} from '../src/district/sim/lash.ts'
import {
  newLighter,
  advance as lAdvance,
  aim,
  result as lResult,
  draft,
  crossing,
} from '../src/district/sim/lighter.ts'
import { newStorm, work, advance as sAdvance, secured, isOpen } from '../src/district/sim/storm.ts'
import { yardBot, craneBot } from './bots.mjs'
let bad = 0
const ok = (c, m, x) => {
  if (!c && bad++ < 25) console.log('FAIL', m, x ?? '')
}
const W = process.argv[2] || path.resolve('public/ctg-port/world'),
  J = (f) => JSON.parse(fs.readFileSync(path.join(W, f), 'utf8'))
const places = J('places.json'),
  port = J('port.json'),
  routes = J('routes.json'),
  channel = J('channel.json'),
  man = J('manifest.json')
const sites = sitesFrom(places, port, routes)
const t0 = performance.now()
// ---------------------------------------------------------------- 1. every place, every season, every ticket set, shallow to deep
const ticketSets = [['trailer'], ['trailer', 'yard'], ['trailer', 'yard', 'crane', 'lighter']]
const texts = (j) => [TITLE[j.type](j), LINE[j.type](j), ...j.stages.map((s) => STAGE[s.kind](s))].join(' | ')
const check = (offers, run) => {
  ok(offers.length === 3, 'three offers')
  for (const j of offers) {
    ok(
      j.stages.length > 1 && j.stages.every((s) => Number.isFinite(s.x) && Number.isFinite(s.z)),
      'stages',
      j.id,
    )
    ok(j.expectedS <= (j.big ? LIMITS.maxBigS : LIMITS.maxJobS), 'too long', [j.type, j.expectedS])
    ok(
      !j.timeLimitS || j.timeLimitS >= Math.min(j.expectedS * 1.15, LIMITS.minHighWaterLeadS) - 1,
      'time limit too tight',
      [j.type, j.expectedS, j.timeLimitS],
    )
    ok(j.pay > 0 && j.score > 0, 'reward', j.id)
    ok(
      j.twists.every((t) => !TWISTS[t].seasons || TWISTS[t].seasons.includes(j.season)),
      'twists',
      j.twists,
    )
    ok(!/undefined|NaN|null/.test(texts(j)), 'text', texts(j))
    ok(run.tickets.includes(TYPES[j.type].needs) || (j.slot === 2 && j.tryout), 'ticket', [
      j.type,
      run.tickets,
      j.slot,
    ])
    ok(!j.big || j.slot === 2, 'big only bold', j.type)
    if (TYPES[j.type].seasons) ok(TYPES[j.type].seasons.includes(j.season), 'season', j.type)
  }
}
let n = 0
const bases = sites.filter((s) => s.kind !== 'anchorage' && s.kind !== 'landmark')
for (const b of bases)
  for (const season of SEASONS)
    for (const tickets of ticketSets)
      for (const jobIndex of [0, 1, 3, 9, 30, 300]) {
        const run = {
          ...newRun({ seed: 'grid', season, siteId: b.id }),
          jobIndex,
          tickets,
          min: jobIndex * 400,
        }
        check(offersFor(sites, run), run)
        n += 3
      }
// ---------------------------------------------------------------- 2. long runs
const types = {},
  areas = {},
  slots = { big: 0 },
  pick = {}
let jobs = 0,
  tryouts = 0
for (let r = 0; r < 160; r++) {
  const rng = makeRng('bot' + r),
    run = newRun({ seed: 'run-' + r, season: SEASONS[r % 4], siteId: sites.find((s) => s.key === 'gate').id })
  for (let i = 0; i < (r < 3 ? 1500 : 60) && !run.over; i++) {
    const offers = offersFor(sites, run)
    check(offers, run)
    const j = offers[rng.int(0, 2)]
    act.take(run, j)
    types[j.type] = (types[j.type] || 0) + 1
    if (j.area) areas[j.area] = (areas[j.area] || 0) + 1
    if (j.big) slots.big++
    ok(
      !(j.big && j.area && run.recent.areas.includes(j.area)) || j.area === 'storm',
      'big job repeats an area',
      [j.area, run.recent.areas],
    )
    let saw = {}
    while (true) {
      const s = run.job.stages[run.stage]
      act.time(run, 20)
      const r_ = act.stageDone(run)
      Object.entries(can(run)).forEach(([k, v]) => {
        if (v) saw[k] = 1
      })
      if (r_ === 'done') break
    }
    ok(!saw.sendGang || ['turnround'].includes(j.type), 'gang only on a turn-round', j.type)
    ok(!saw.sendCrew || ['signal', 'lighter'].includes(j.type), 'crew only on a signal or a lighter', j.type)
    ok(!saw.hours || j.type === 'stack', 'clerk only in the yard', j.type)
    ok(!saw.guide || j.type === 'turnround', 'signaller only on a turn-round', j.type)
    if (j.type === 'lighter' && j.stages.some((s) => s.kind === 'board' && s.p.who === 'sareng'))
      pick.sareng = (pick.sareng || 0) + 1
    if (saw.hours) pick.clerk = (pick.clerk || 0) + 1
    act.time(run, j.expectedS * 0.9)
    act.near(run, rng.next())
    const res = rng.range(0.4, 1)
    const before = run.tickets.length
    rng.chance(0.06)
      ? act.fail(run)
      : act.complete(run, {
          result: res,
          moves: j.moves,
          tonnes: j.type === 'lighter' ? 1500 : 0,
          people: j.people,
        })
    if (run.tickets.length > before) tryouts++
    ok(
      Object.values(run.aboard).every((v) => v === 0),
      'everyone goes home',
    )
    ok(
      !['anchorage', 'landmark'].includes(sites[run.siteId].kind),
      'ends where jobs are',
      sites[run.siteId].key,
    )
    jobs++
    if (rng.chance(0.3)) act.sleep(run)
    act.tea(run)
    for (const t of ['yard', 'crane', 'lighter']) act.ticket(run, t)
  }
}
ok(
  ['gcb', 'cct', 'nct'].every((k) => areas[k] > 0),
  'the turn-round visits every terminal',
  areas,
)
ok(
  Object.keys(TYPES).every((k) => types[k] > 0),
  'every job type offered',
  types,
)
ok(tryouts > 0, 'try-outs give tickets')
ok(pick.clerk > 0 && pick.sareng > 0, 'the clerk and the sareng both come along', pick)
// ---------------------------------------------------------------- 3. same seed, same run. Saving and loading changes nothing
const play = (cut) => {
  let run = newRun({ seed: 'same', season: 'monsoon', siteId: 0 })
  const rng = makeRng('picks'),
    log = []
  for (let i = 0; i < 80; i++) {
    if (cut && i % 9 === 0) run = JSON.parse(JSON.stringify(run))
    const j = offersFor(sites, run)[rng.int(0, 2)]
    log.push(j.id, j.type)
    act.take(run, j)
    while (act.stageDone(run) === 'next');
    act.time(run, j.expectedS)
    act.complete(run, { result: 0.8 })
  }
  return log.join() + run.score + run.money
}
ok(play(false) === play(true), 'resume equals no break')
// ---------------------------------------------------------------- 4. saves
class Fake {
  constructor(max = 1e9) {
    this.m = new Map()
    this.max = max
  }
  getItem(k) {
    return this.m.get(k) ?? null
  }
  setItem(k, v) {
    let s = v.length
    for (const [q, w] of this.m) if (q !== k) s += w.length
    if (s > this.max) throw new Error('quota')
    this.m.set(k, v)
  }
  removeItem(k) {
    this.m.delete(k)
  }
}
{
  const st = new Fake(),
    s = makeSaves(st),
    run = newRun({ seed: 'a', season: 'winter' })
  run.sim = newYard({ seed: 'x' })
  for (let i = 1; i <= 5; i++) {
    run.score = i
    s.saveRun(run)
  }
  ok(s.loadRun().score === 5 && s.loadRun().sim.boxes, 'newest slot, with the half-done shift')
  const top = [...st.m]
    .filter(([k]) => /run\.[ab]/.test(k))
    .sort((x, y) => JSON.parse(y[1]).n - JSON.parse(x[1]).n)[0][0]
  st.m.set(top, st.m.get(top).slice(0, 80))
  ok(s.loadRun().score === 4, 'torn write falls back')
  for (let i = 0; i < 70; i++) s.addRun({ id: 'r' + i, score: (i * 37) % 1000, when: i })
  ok(s.runs().length === SAVE.keepRuns, 'keeps the best')
  const s2 = makeSaves(new Fake())
  ok(
    s2.importAll(s.exportAll(), true).added === SAVE.keepRuns && s2.loadRun().score === 4,
    'export and import',
  )
  ok(!s2.importAll('junk').ok, 'bad import refused')
  const none = makeSaves({
    getItem() {
      throw 1
    },
    setItem() {
      throw 1
    },
    removeItem() {},
  })
  ok(!none.persistent && none.saveRun(run) && none.loadRun(), 'plays on without storage')
  const full = makeSaves(new Fake(9000))
  for (let i = 0; i < 50; i++) full.addRun({ id: 'x' + i, score: i, when: i })
  ok(full.saveRun({ ...run, sim: null }) && full.loadRun(), 'makes room when full')
  ok(summary(run).seed === 'a', 'summary')
}
// ---------------------------------------------------------------- 5. the five pieces of work, by bot
const avg = (N, f) => {
  const a = {}
  for (let i = 0; i < N; i++) for (const [k, v] of Object.entries(f(i))) a[k] = (a[k] || 0) + v / N
  for (const k in a) a[k] = +a[k].toFixed(2)
  return a
}
const Y = {}
for (const style of ['careful', 'nearest', 'random']) {
  let k = 0
  Y[style] = avg(160, (i) => {
    const y = yardBot(newYard({ seed: 's' + i, heat: 1 + (i % 4) * 0.8, reefer: i % 3 === 0 }), style, () =>
      makeRng(`r${i}:${k++}`).next(),
    )
    return {
      result: yardResult(y),
      rehandles: y.stats.rehandles,
      waitS: y.stats.waitS / Math.max(1, y.stats.served),
      claims: y.stats.claims,
    }
  })
}
ok(
  Y.careful.result > Y.nearest.result + 0.05 && Y.careful.rehandles < Y.nearest.rehandles * 0.6,
  'careful stacking pays',
  Y,
)
const H = {}
for (const style of ['careful', 'rushed'])
  for (const sig of [0, 1])
    H[style + sig] = avg(40, (i) => {
      const s = craneBot(
        newHook({
          seed: 'h' + i,
          rig: i % 3 ? 'gantry' : 'derrick',
          moves: 8,
          heat: 1 + (i % 4),
          signaller: !!sig,
          windKph: 10 + (i % 5) * 8,
        }),
        style,
      )
      return { result: hookResult(s), knocks: s.stats.knocks, secPerMove: secPerMove(s) }
    })
ok(
  H.careful0.result > H.rushed0.result + 0.3 && H.rushed1.knocks < H.rushed0.knocks,
  'chasing the swing pays, and the signaller helps',
  H,
)
const lashPlay = (d, style) => {
  let g = 0
  const seq = []
  for (let b = 0; b < d.bays; b++) for (let i = 0; i < d.across; i++) seq.push([b, i])
  while (!d.over && g++ < 20000) {
    for (const w of d.gang)
      if (!w.on) {
        const p = gangPick(d, w)
        if (p) openAt(d, w, ...p)
      }
    if (!d.me.on) {
      const taken = new Set(d.gang.filter((q) => q.on).map((q) => q.on.join())),
        free = seq.filter(([b, i]) => !d.stacks[b][i].open && !taken.has(b + ',' + i)),
        c = d.me
      const pick =
        style === 'order'
          ? free[0]
          : free.sort(
              (p, q) =>
                Math.abs(p[0] - c.bay) * 7 +
                Math.abs(p[1] - c.i) * 2.6 -
                (Math.abs(q[0] - c.bay) * 7 + Math.abs(q[1] - c.i) * 2.6),
            )[0]
      if (pick) openAt(d, d.me, ...pick)
      else {
        d.me.bay = -1
      }
    } // nothing to open: step off the bay, out from under the crane
    deckAdvance(d, 0.5)
  }
  return d
}
const D = {}
for (const style of ['order', 'nearest'])
  for (const gang of [0, 3])
    D[style + gang] = avg(120, (i) => {
      const d = lashPlay(newDeck({ seed: 'd' + i, heat: 1 + (i % 4), gang, rain: i % 3 === 0 }), style)
      return { result: deckResult(d), idleS: d.stats.idleS, minutes: d.t / 60 }
    })
ok(
  D.order0.result > D.nearest0.result && D.order3.idleS < D.order0.idleS && D.order0.minutes < 6.5,
  'follow the crane, and the gang helps',
  D,
)
const L = {}
for (const style of ['even', 'lazy'])
  L[style] = avg(120, (i) => {
    const l = newLighter({ seed: 'l' + i, heat: 1 + (i % 4) })
    while (!l.over) {
      if (style === 'even') {
        let best = 2,
          bc = 1e9
        for (let z = 0; z < 6; z++) {
          const h = l.holds.slice()
          h[z] += 10
          const c =
            Math.abs(h[1] + h[3] + h[5] - (h[0] + h[2] + h[4])) + Math.abs(h[4] + h[5] - (h[0] + h[1])) * 1.4
          if (c < bc) {
            bc = c
            best = z
          }
        }
        aim(l, best)
      } else aim(l, 2)
      lAdvance(l, 0.25)
    }
    return { result: lResult(l), spilledT: l.stats.spilledT, minutes: l.t / 60 }
  })
ok(L.even.result > 0.95 && L.lazy.result < 0.7 && L.even.minutes < 4, 'even loading pays', L)
const spots = {
  blocks: port.blocks.map((b) => ({ x: b.a[0], z: b.a[1] })),
  cranes: port.berths.filter((b) => b.kind === 'gantry').map((b) => ({ x: b.a[0], z: b.a[1] })),
  lighters: places.find((p) => p.key === 'banglabazar').pontoons.map(([x, z]) => ({ x, z })),
  sheds: port.sheds.map((s) => ({ x: s.p[0][0], z: s.p[0][1] })),
  berths: port.berths.map((b) => ({ x: b.a[0], z: b.a[1] })),
}
const stormPlay = (style, crew, i) => {
  const s = newStorm({ seed: 's' + i, heat: 1 + (i % 4), spots })
  const me = { x: port.gates[0].p[0], z: port.gates[0].p[1], task: null, walk: 0 },
    team = Array.from({ length: crew }, () => ({ task: null }))
  while (!s.over) {
    const dt = 0.5
    sAdvance(s, dt)
    if (style === 'nothing') continue
    for (const c of team) {
      const cur = c.task && s.tasks.find((t) => t.id === c.task)
      if (!cur || cur.done >= cur.need) {
        const free = s.tasks.filter(
          (t) =>
            t.done < t.need &&
            isOpen(s, t) &&
            !['lighter', 'lines'].includes(t.kind) &&
            t.id !== me.task &&
            !team.some((q) => q.task === t.id),
        )
        c.task = free.sort((p, q) => STORM.weight[q.kind] - STORM.weight[p.kind])[0]?.id || null
      }
      if (c.task) work(s, c.task, dt, STORM.crewRate)
    }
    if (me.walk > 0) {
      me.walk -= dt
      continue
    }
    const cur = me.task && s.tasks.find((t) => t.id === me.task)
    if (cur && cur.done < cur.need && isOpen(s, cur)) {
      work(s, cur.id, dt)
      continue
    }
    const open = s.tasks.filter(
      (t) =>
        t.done < t.need &&
        (isOpen(s, t) || (t.onlyAfter && s.t < t.onlyAfter && t.onlyAfter - s.t < 60)) &&
        !team.some((q) => q.task === t.id),
    )
    if (!open.length) continue
    const d = (t) => Math.hypot(t.x - me.x, t.z - me.z) / STORM.moveMps
    const pick =
      style === 'nearest'
        ? open.sort((p, q) => d(p) - d(q))[0]
        : open.sort(
            (p, q) => STORM.weight[q.kind] / (d(q) + q.need) - STORM.weight[p.kind] / (d(p) + p.need),
          )[0]
    me.walk = d(pick)
    me.x = pick.x
    me.z = pick.z
    me.task = pick.id
  }
  return { secured: secured(s), win: secured(s) >= STORM.winShare ? 1 : 0 }
}
const S = {}
for (const style of ['weighted', 'nearest', 'nothing'])
  for (const crew of [0, 2]) S[style + crew] = avg(200, (i) => stormPlay(style, crew, i))
ok(
  S.weighted2.win > 0.6 &&
    S.weighted2.secured >= S.nearest2.secured &&
    S.weighted0.secured > S.nearest0.secured &&
    S.nothing2.win === 0,
  'a storm can be won, by choosing, with the crew',
  S,
)
// ---------------------------------------------------------------- 6. money: a fair worker pays the mess and home; a poor one does not
const econ = (res, N = 60) =>
  avg(N, (i) => {
    const rng = makeRng('e' + i + res),
      run = newRun({ seed: 'econ' + i, season: 'winter', siteId: sites.find((s) => s.key === 'gate').id })
    let days = 0
    for (let k = 0; k < 120 && !run.over; k++) {
      const j = offersFor(sites, run)[1]
      act.take(run, j)
      while (act.stageDone(run) === 'next');
      act.time(run, j.expectedS * 1.2)
      act.complete(run, { result: res })
      act.tea(run)
      if (k % 4 === 3) act.sleep(run)
      days = Math.floor(run.min / 1440)
    }
    return { days, punches: run.punches, over: run.over ? 1 : 0, money: run.money }
  })
const E = { good: econ(0.8), poor: econ(0.25) }
ok(E.good.over < 0.1 && E.poor.over > 0.5, 'a fair worker keeps the pass, a poor one loses it', E)
// ---------------------------------------------------------------- 7. the tide and the bars
const hw = [],
  lw = []
for (let d = 0; d < 30; d++) {
  hw.push(nextHigh(d * 1440, 0.37).heightM)
  lw.push(nextLow(d * 1440, 0.37).heightM)
}
ok(
  Math.min(...hw) > 3.9 && Math.max(...hw) < 4.8 && Math.min(...lw) > 0.3 && Math.max(...lw) < 1.4,
  'tide like the tables',
  [Math.min(...hw), Math.max(...hw), Math.min(...lw), Math.max(...lw)],
)
const outer = channel.bars.find((b) => b.en === 'Outer bar')
let closed = 0
for (let m = 0; m < 1440; m += 5) if (!crossing(m, 4.6, outer.chartM, 0.37).ok) closed += 5
ok(closed > 120 && closed < 720, 'a full lighter waits for the tide on the outer bar some of the day', closed)
// ---------------------------------------------------------------- 8. the map: berths face water, blocks are on paving, ships float
const N = man.cells + 2
const cache = {}
const chunk = (i, j) =>
  (cache[i + '_' + j] ??= (() => {
    try {
      return zlib.gunzipSync(fs.readFileSync(path.join(W, 'chunks', `${i}_${j}.gz`)))
    } catch {
      return null
    }
  })())
const plane = (p, x, z) => {
  const i = Math.floor(x / man.chunkM),
    j = Math.floor(z / man.chunkM),
    d = chunk(i, j)
  if (!d) return p < 2 ? 255 : 0
  const c = Math.floor((x - i * man.chunkM) / man.cellM) + 1,
    r = Math.floor((z - j * man.chunkM) / man.cellM) + 1
  return d[p * N * N + r * N + c]
}
const low = (x, z) => plane(0, x, z) - 128,
  high = (x, z) => plane(1, x, z) - 128,
  ground = (x, z) => plane(2, x, z)
for (const b of port.berths) {
  const m = [(b.a[0] + b.b[0]) / 2, (b.a[1] + b.b[1]) / 2]
  ok(low(m[0] + b.out[0] * 30, m[1] + b.out[1] * 30) > 4, 'berth faces water at low tide', b.id)
  ok(high(m[0] - b.out[0] * 20, m[1] - b.out[1] * 20) < 0, 'apron is dry', b.id)
}
for (const k of port.blocks)
  ok(
    ground(k.a[0] + k.dir[0] * 20 + k.across[0] * 6, k.a[1] + k.dir[1] * 20 + k.across[1] * 6) === 4,
    'block on paving',
    k.id,
  )
for (const p of places) {
  if (p.ships) for (const s of p.ships) ok(low(s.x, s.z) > 20, 'ship at anchor floats at low tide', p.key)
  if (p.crossing) ok(p.crossing.m > 60, 'a real crossing', p.key)
  if (p.yard) ok(high(...p.yard.gate) < 0, 'depot gate on land', p.key)
}
ok(channel.bars.length === 3 && channel.p.every(([x, z]) => high(x, z) > 0), 'channel in water')
const ms = (performance.now() - t0) / 1000
{
  let sig = 0
  const gate = sites.find((s) => s.key === 'gate').id
  for (let i = 0; i < 400; i++) {
    const r = {
      ...newRun({ seed: 'calm' + i, season: 'autumn', siteId: gate, storms: false }),
      jobIndex: 4 + (i % 30),
      tickets: ['trailer', 'yard', 'crane', 'lighter'],
    }
    sig += offersFor(sites, r).filter((j) => j.type === 'signal').length
  }
  ok(sig === 0, 'cyclone signals off means no signal jobs', sig)
}
console.log(
  `${n} offers checked at ${bases.length} places, ${jobs} jobs played, ${tryouts} tickets won in try-outs, in ${ms.toFixed(1)} s`,
)
console.log('types', types)
console.log('big job areas', areas)
console.log('pickups', JSON.stringify(pick))
console.log(
  'heat',
  [0, 5, 10, 30, 100].map((i) => heatAt(i).toFixed(2)).join(' '),
  ' dues',
  [0, 3, 10].map((k) => dueAmount({ dues: { paid: k } })).join(' '),
)
console.log('yard', JSON.stringify(Y))
console.log('crane', JSON.stringify(H))
console.log('deck', JSON.stringify(D))
console.log('lighter', JSON.stringify(L))
console.log('storm', JSON.stringify(S))
console.log('money', JSON.stringify(E))
console.log('outer bar closed to a full lighter', closed, 'min a day')
console.log(bad ? bad + ' problems' : 'all good')
process.exit(bad ? 1 : 0)
