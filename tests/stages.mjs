import { readFileSync } from 'node:fs'
import { Port } from '../src/district/index.ts'
import { openWorld } from '../src/district/world/world.js'
import { sitesFrom } from '../src/district/jobs/sites.ts'
import { Shift } from '../src/district/jobs/shift.ts'
import { act, newRun, offersFor } from '../src/district/jobs/run.ts'
import { TICKETS } from '../src/district/tuning.ts'
import { makeSaves } from '../src/district/jobs/save.ts'
import { warp } from '../src/district/sim/motion.ts'

// Make real checkpoints from the TypeScript simulations. The production game has no debug or test entry point.
export async function checkpoints() {
  const world = await openWorld({
    url: (p) => 'data:;base64,' + readFileSync('public/' + p).toString('base64'),
  })
  const routes = JSON.parse(readFileSync('public/ctg-port/world/routes.json', 'utf8'))
  const sites = sitesFrom(world.places, world.port, routes)
  const saved = new Map(),
    m = new Map()
  const saves = makeSaves({
    getItem: (k) => m.get(k),
    setItem: (k, v) => m.set(k, v),
    removeItem: (k) => m.delete(k),
  })
  const port = new Port()
  port.world = world
  for (let i = 0; i < 400 && saved.size < 12; i++) {
    const r = newRun({ seed: 'stage-' + i, season: 'autumn', siteId: i % 8 })
    r.jobIndex = i
    r.tickets = Object.keys(TICKETS)
    for (const job of offersFor(sites, r)) {
      const ctx = structuredClone(r)
      const host = {
        clock: { now: () => ctx.min, tidePhase: () => ctx.phase },
        needs: { set() {} },
        wallet: { money: () => ctx.money },
        events: { emit() {} },
      }
      const g = (port.game = new Shift(host, world, sites, routes))
      g.r = ctx
      act.take(ctx, job)
      for (const s of job.stages) {
        if (s.kind === 'go') warp(g.p, s.x, s.z)
        g.begin()
        const id = s.kind === 'hook' ? s.p.rig : s.kind === 'stack' ? job.type : s.kind
        if (
          [
            'gantry',
            'derrick',
            'sail',
            'stack',
            'rail',
            'load',
            'bar',
            'storm',
            'reverse',
            'gate',
            'cross',
            'haul',
          ].includes(id) &&
          !saved.has(id)
        ) {
          m.clear()
          if (id === 'sail') g.r.punches = 2
          saves.saveRun({
            min: ctx.min,
            money: ctx.money,
            phase: ctx.phase,
            needs: ctx.needs,
            port: port.save(),
          })
          saved.set(id, m.get('ctg-port.run.a'))
        }
        if (s.kind === 'load') g.tally.draft = 4.1
        act.stageDone(ctx)
      }
    }
  }
  return saved
}
