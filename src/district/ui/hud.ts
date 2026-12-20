import * as ui from './parts.js'
import {clockAt,nextHigh,tideStrip} from '../jobs/clock'
import type {Host} from '../../district'
import type {Player} from '../sim/motion'
import {nearest,type World} from '../world/types'
export const hm=(min:number)=>{const c=clockAt(min);return String(c.hour).padStart(2,'0')+':'+String(c.minute).padStart(2,'0')}
export const button=(key:string,label:string,kind='paper')=>`<button data-key="${key}" class="btn p-${kind}">${label}</button>`
export function hud(h:Host,w:World,p:Player){
 const t=h.clock.now(),phase=h.clock.tidePhase(),n=h.needs.get(),place=nearest(w,p)
 const map=`<img alt="" class="abs px" width="2304" height="2560" src="${h.assets.url('ctg-port/ui/chart_2x.png')}" style="left:${62-p.x/4}px;top:${62-p.z/4}px">`
 return ui.placeTide(place.en,`Day ${clockAt(t).day} · ${hm(t)}`,'',[tideStrip(t,phase),0,null,'High '+hm(nextHigh(t,phase).min)])+
 ui.score(0,1)+ui.state({meters:[n.energy,n.fuel],speed:p.speed*9,v:Math.round(p.speed*3.6),unit:'km/h',note:p.mode==='bike'?'Bicycle':'On foot'})+ui.mini(map)+
 `<div class="actions row g8">${button('bike',p.mode==='bike'?'B · Walk':'B · Bicycle','mustard')}</div>`+
 ui.keys([['WASD','Move'],['Shift','Faster'],['↓','Gate 1'],['←','Quay']])
}
