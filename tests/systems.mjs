import { strict as assert } from 'node:assert'
import test from 'node:test'
import { readFileSync as file, readdirSync } from 'node:fs'
import { openWorld } from '../src/district/world/world.js'
import { newRun, act, can, offersFor } from '../src/district/jobs/run.ts'
import { sitesFrom } from '../src/district/jobs/sites.ts'
import { makeSaves } from '../src/district/jobs/save.ts'
import { Shift } from '../src/district/jobs/shift.ts'
import { TICKETS, SEASONS, CLOCK, LIMITS, LASH, HOOK } from '../src/district/tuning.ts'
import { tideLevel, tideAt, nextHigh } from '../src/district/jobs/clock.ts'
import * as deck from '../src/district/sim/lash.ts'
import * as hook from '../src/district/sim/hook.ts'
import * as yard from '../src/district/sim/stack.ts'
import * as lighter from '../src/district/sim/lighter.ts'
import * as storm from '../src/district/sim/storm.ts'
const read = (p) => file(p, 'utf8'),
  data = (name) => JSON.parse(read('public/ctg-port/world/' + name + '.json'))
const assets = { url: (p) => 'data:;base64,' + file('public/' + p).toString('base64') }
const world = await openWorld(assets),
  routes = data('routes'),
  sites = sitesFrom(world.places, world.port, routes)
const run = () => newRun({ seed: 'test-port', season: 'spring' })
test('Port code uses the host contract. Simulation has no renderer dependency', () => {
  for (const path of readdirSync('src/district', { recursive: true })) {
    if (!/\.[jt]s$/.test(path)) continue
    const code = read('src/district/' + path)
    assert.doesNotMatch(code, /from ['"][^'"]*\/host\//)
    if (/^(sim|jobs)/.test(path)) assert.doesNotMatch(code, /from ['"]three/)
  }
  for (const d of JSON.parse(read('src/doors.json'))) {
    const real = world.geo.toLonLat(...d.game),
      p = world.geo.toGame(...real)
    assert.ok(Math.hypot(p[0] - d.game[0], p[1] - d.game[1]) < 0.001)
  }
})
test('Tidal heights and high-water periodicity', () => {
  for (let m = 0; m < 20000; m += 113) {
    const a = nextHigh(m, 0.33),
      b = nextHigh(a.min + 100, 0.33)
    assert.ok(a.min > m)
    assert.ok(Math.abs(b.min - a.min - CLOCK.tideMin) <= 2)
    assert.ok(a.heightM >= 4.1 && a.heightM <= 4.66)
    assert.ok(tideLevel(m, 0.33) >= 0 && tideLevel(m, 0.33) <= 1)
  }
})
test('Deck warnings allow a full three seconds and a clear escape', () => {
  const d = deck.newDeck({ seed: 'deck' })
  deck.openAt(d, d.me, 0, 0)
  while (d.me.on) deck.advance(d, 1 / 60)
  for (let i = 0; i < 170; i++) deck.advance(d, 1 / 60)
  assert.equal(d.stats.stops, 0)
  assert.ok(d.danger > 2.7)
  d.me.i = -1
  for (let i = 0; i < 365; i++) deck.advance(d, 1 / 60)
  assert.equal(d.stats.lifts, 1)
  assert.ok(HOOK.gust.warnS >= LIMITS.warnS && LASH.dangerWarnS >= LIMITS.warnS)
})
test('Crane swing, yard moves and a save midway through a lift', () => {
  const h = hook.newHook({ seed: 'hook' })
  for (let i = 0; i < 35; i++) hook.step(h, 1 / 60, { trolley: 1 })
  assert.notEqual(h.th, 0)
  const m = new Map(),
    st = makeSaves({
      getItem: (k) => m.get(k),
      setItem: (k, v) => m.set(k, v),
      removeItem: (k) => m.delete(k),
    })
  st.saveRun({ sim: h })
  const copy = st.loadRun().sim
  hook.step(h, 1 / 60, { hoist: 1 })
  hook.step(copy, 1 / 60, { hoist: 1 })
  assert.deepEqual(h, copy)
  const y = yard.newYard({ seed: 'yard' })
  yard.advance(y, 25)
  const q = y.lane.find((a) => a.kind === 'in')
  assert.ok(yard.move(y, q.bay, -1) > 0)
  assert.equal(yard.check(y, 0, 0), 'Not in the plan')
  assert.ok(yard.move(y, y.plan[0], 0) > 0)
})
test('A loaded lighter waits for depth. An untouched port cannot survive a cyclone', () => {
  const l = lighter.newLighter({ seed: 'bar' })
  for (let i = 0; i < 100 && !l.over; i++) {
    lighter.aim(l, i % 6)
    lighter.advance(l, 8)
  }
  assert.ok(l.over)
  assert.ok(lighter.draft(l) > 4)
  assert.equal(lighter.crossing(372, 4.6, 3.8).ok, false)
  const spots = Object.fromEntries(
    ['blocks', 'cranes', 'lighters', 'sheds', 'berths'].map((k) => [k, sites.slice(0, 5)]),
  )
  const s = storm.newStorm({ seed: 'test', spots })
  storm.advance(s, 600)
  assert.ok(s.over)
  assert.equal(storm.secured(s), 0)
})
test('A live lashing shift pays exactly once through the host wallet', async () => {
  let min = 0,
    money = 900,
    paid = 0
  const needs = { energy: 1, fuel: 1 }
  const h = {
    wallet: {
      money: () => money,
      add: (n) => {
        money += n
        paid++
      },
      spend: () => false,
    },
    storage: { setItem() {} },
    input: { axis: () => 0, held: () => false, pressed: () => false },
    clock: { now: () => min, tidePhase: () => 0 },
    events: { emit() {} },
    needs: { get: () => needs, set: (v) => Object.assign(needs, v) },
  }
  const g = new Shift(h, world, sites, routes),
    r = await world.region(5040, 2230, 450)
  const step = (k) => {
    if (k) g.command(k)
    g.step(1 / 60, r)
    min += 1 / 60
  }
  step('board')
  step('act')
  step('bus')
  for (let i = 0; i < 550 && g.s.kind !== 'lash'; i++) step()
  assert.equal(g.s.kind, 'lash')
  step('second')
  for (let i = 0; i < 36000 && g.r.job; i++) step()
  assert.equal(g.r.stats.jobs, 1)
  assert.ok(money > 900)
  assert.equal(paid, 1)
})
test('200 consecutive bookings from each playable starting site in each season', () => {
  let count = 0
  for (const season of SEASONS)
    for (const site of sites.filter((v) => !['anchorage', 'landmark'].includes(v.kind))) {
      const r = newRun({ season, seed: season + site.key, siteId: site.id })
      for (let i = 0; i < 200; i++) {
        const offers = offersFor(sites, r)
        assert.equal(offers.length, 3)
        const j = offers[i % 3]
        assert.ok(j.stages.length > 1)
        act.take(r, j)
        while (act.stageDone(r) === 'next') {}
        act.time(r, j.expectedS * 0.8)
        act.complete(r, { result: 1, moves: j.moves, people: j.people })
        if (r.dues.short) throw Error('dues missed ' + season + site.key + i)
        assert.equal(can(r).sendGang, false)
        count++
      }
    }
  console.log(count, 'bookings completed')
})

import { Port } from '../src/district/index.ts'
import { hud } from '../src/district/ui/hud.ts'
import { warp } from '../src/district/sim/motion.ts'
function hostFixture() {
  const events = []
  const needs = { energy: 1, fuel: 1 }
  const h = {
    assets: { url: (p) => p },
    wallet: { money: () => 900, add() {}, spend: () => false },
    storage: { setItem() {} },
    input: { axis: () => 0, held: () => false, pressed: () => false },
    clock: { now: () => 0, tidePhase: () => 0 },
    events: { emit: (name, data) => events.push({ name, data }) },
    needs: { get: () => needs, set: (v) => Object.assign(needs, v) },
  }
  const port = new Port()
  port.world = world
  port.host = h
  port.game = new Shift(h, world, sites, routes)
  port.view = { dress() {}, rebuild() {}, region: {} }
  return { port, events, g: port.game }
}
test('Leaving and entering each district door keeps the current shift and position', () => {
  const { port, g, events } = hostFixture()
  g.board()
  g.command('act')
  g.menu()
  g.action = ''
  const id = g.r.job.id
  for (const door of port.doors) {
    warp(g.p, ...door.game)
    port.atExit = false
    g.page = 'chart'
    port.step(1 / 60)
    const last = events.at(-1)
    assert.equal(last.name, 'district:leave')
    assert.equal(last.data.door.id, door.id)
    const snapshot = JSON.parse(JSON.stringify(port.save()))
    port.restore(snapshot)
    port.enter(last.data.at, door.id)
    assert.equal(g.r.job.id, id)
    assert.ok(Math.hypot(g.p.x - door.game[0], g.p.z - door.game[1]) < 0.001)
  }
})
test('A host cyclone alert suspends and restores a deck in progress', () => {
  const { port, g } = hostFixture()
  g.board()
  act.take(g.r, g.offers[0])
  g.r.stage = 1
  g.begin()
  g.page = ''
  g.command('act')
  g.deck(1 / 60)
  g.action = ''
  const deck = JSON.stringify(g.r.sim)
  g.signal(8, 4)
  assert.equal(g.offers.length, 1)
  assert.ok(!hud(g).includes('Other offers'))
  const body = JSON.stringify(port.save())
  assert.ok(body.length < 40000)
  port.restore(JSON.parse(body))
  g.command('act')
  g.menu()
  g.action = ''
  while (g.s.kind !== 'storm') g.next()
  assert.equal(g.r.sim.alert, 4)
  assert.match(hud(g), /Send crew/)
  g.finish(true)
  assert.equal(g.r.job.type, 'lash')
  assert.equal(JSON.stringify(g.r.sim), deck)
  assert.equal(can(g.r).sendCrew, false)
})
test('Start and display each stage of all ten job types with real map data and pickup permissions', () => {
  const { g } = hostFixture(),
    jobs = new Map()
  for (let i = 0; i < 500 && jobs.size < 10; i++) {
    const ctx = run()
    ctx.tickets = Object.keys(TICKETS)
    ctx.jobIndex = i
    ctx.siteId = i % 8
    ctx.seed += i
    for (const j of offersFor(sites, ctx)) jobs.set(j.type, j)
  }
  assert.equal(jobs.size, 10)
  for (const j of jobs.values()) {
    g.r = run()
    g.page = ''
    act.take(g.r, j)
    for (const stage of j.stages) {
      g.begin()
      const html = hud(g)
      assert.ok(!html.includes('undefined'), j.type + ' ' + stage.kind)
      if (stage.kind === 'lash') assert.equal(html.includes('Send the gang'), can(g.r).sendGang)
      if (stage.kind === 'storm' || stage.kind === 'load')
        assert.equal(html.includes('Send crew'), can(g.r).sendCrew)
      if (stage.kind === 'hook') assert.equal(g.r.sim.signaller, can(g.r).guide)
      if (stage.kind === 'load') g.tally.draft = 4.2
      act.stageDone(g.r)
    }
    act.complete(g.r, { result: 1 })
    assert.ok(!Object.values(can(g.r)).some(Boolean))
  }
})

import { floatDeck, sail } from '../src/district/sim/cranes.ts'
import { craneBot } from './bots.mjs'
test('Both cranes work at either end of the tide, and only a derrick moves with the ship', () => {
  for (const rig of ['gantry', 'derrick']) {
    for (const level of [0, 1]) {
      const d = hook.newHook({ seed: 'berth-' + rig, rig, moves: 5 })
      const previous = d.H
      floatDeck(d, 10.6, level)
      assert.equal(d.H === previous, rig === 'gantry')
      const bot = craneBot(d, 'careful')
      assert.equal(bot.stats.moves, 5)
    }
  }
})
test('A pilot waiting for high water does not cause a late pay deduction', () => {
  const { g } = hostFixture()
  const ctx = g.r
  ctx.tickets = Object.keys(TICKETS)
  ctx.jobIndex = 12
  let j
  for (let i = 0; i < 100 && !j; i++) {
    ctx.reroll = i
    j = offersFor(sites, ctx).find((v) => v.type === 'turnround')
  }
  act.take(ctx, j)
  ctx.stage = j.stages.length - 1
  g.begin()
  g.command('act')
  for (let i = 0; i < 1200 && ctx.job; i++) {
    ctx.jobClockS += 1 / 60
    sail(g, 1 / 60)
  }
  assert.equal(ctx.stats.jobs, 1)
  assert.doesNotMatch(g.note, /Late/)
  assert.equal(ctx.min, j.highWater.min)
})
