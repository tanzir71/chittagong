// Simple players for the balance test. They steer perfectly and see everything, so people will do worse. Codex ports these only for the last milestone.
import { check, placeCost, where, LANE_ROW as L, move, advance } from '../src/district/sim/stack.ts'
import { target, loadPos, step } from '../src/district/sim/hook.ts'

/** The yard. 'careful' reads the tags and never buries a sooner box; 'nearest' takes the closest free slot; 'random' anywhere it may. */
export function yardBot(y, style, random = () => 0.5) {
  let guard = 0
  while (!y.over && guard++ < 3000) {
    const c = y.crane
    if (c.carry) {
      const call = y.lane.find((q) => q.kind !== 'in' && q.box === c.carry)
      if (call && !(c.from && c.from[1] === L)) {
        move(y, call.bay, L)
        continue
      }
      let best = null,
        bc = 1e9
      for (let b = 0; b < y.bays; b++)
        for (let r = 0; r < y.rows; r++) {
          if (check(y, b, r) || (c.from && c.from[0] === b && c.from[1] === r)) continue
          const cost =
            style === 'random'
              ? random()
              : style === 'careful'
                ? placeCost(y, c.carry, b, r) * 10 + Math.abs(b - c.bay) * 0.3 + Math.abs(r - c.row) * 0.2
                : Math.abs(b - c.bay) + Math.abs(r - c.row) * 0.5 + y.S[b][r].length * 0.01
          if (cost < bc) {
            bc = cost
            best = [b, r]
          }
        }
      if (!best) {
        advance(y, 5)
        continue
      }
      move(y, ...best)
      continue
    }
    const calls = y.lane.filter((q) => q.kind !== 'in').sort((a, b) => a.t - b.t)
    let done = false
    for (const q of calls) {
      const w = where(y, q.box)
      if (!w || w[1] === L) continue
      move(y, w[0], w[1])
      done = true
      break
    }
    if (done) continue
    const inn = y.lane.find((q) => q.kind === 'in')
    if (inn) {
      move(y, inn.bay, L)
      continue
    }
    advance(y, 2)
  }
  return y
}
/** The crane. 'careful' chases the swing and lowers only when the box is still; 'rushed' runs flat out and drops when over the spot. */
export function craneBot(s, style, dt = 1 / 30) {
  let guard = 0
  while (!s.over && guard++ < 30 * 900) {
    const tg = target(s),
      p = loadPos(s)
    if (!tg) {
      step(s, dt, {})
      continue
    }
    const dx = tg.x - s.x,
      ldx = tg.x - p.x,
      sw = s.L * Math.sin(s.th),
      swv = s.L * s.om * Math.cos(s.th),
      safeY = Math.max(...s.cells.map((c) => c.top)) + 4
    let trolley, hoist
    if (style === 'careful') {
      trolley = Math.max(-1, Math.min(1, (0.3 * dx + 0.5 * sw - 0.5 * swv) / 3))
      hoist =
        p.y < safeY && Math.abs(ldx) > 1.2
          ? 1
          : Math.abs(ldx) < 0.5 && Math.abs(sw) < 0.25
            ? -Math.min(1, Math.max(0.3, (p.y - tg.y) / 5))
            : p.y < safeY
              ? 0.3
              : 0
    } else {
      trolley = Math.abs(dx) > 0.3 ? Math.sign(dx) : 0
      hoist =
        p.y < safeY && Math.abs(ldx) > 1.5 ? 1 : Math.abs(ldx) < 1.0 ? (p.y - tg.y > 1.5 ? -1 : -0.3) : 0
    }
    step(s, dt, { trolley, hoist, auto: true })
  }
  return s
}
