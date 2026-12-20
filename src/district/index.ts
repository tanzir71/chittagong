import type {Host,DistrictModule,Door,LonLat} from '../district'
import doors from '../doors.json'
import {View} from './render/view'
import {openWorld} from './world/world.js'
import type {World} from './world/types'
import {Shift} from './jobs/shift'
import {sitesFrom} from './jobs/sites'
import {SHIFT} from './tuning'
import {player,warp} from './sim/motion'
import {tideLevel} from './jobs/clock'
import {paint} from './ui/update'
import {hud} from './ui/hud'
export class Port implements DistrictModule {
 readonly id='ctg-port'
 readonly name={en:'Chittagong Port',bn:'চট্টগ্রাম বন্দর'} as const
 readonly bounds={west:91.68,east:91.948,north:22.413,south:22.136}
 readonly doors=doors as Door[]
 host!:Host
 world!:World
 view!:View
 game!:Shift
 get p(){return this.game.p}
 dirty=true
 next=0
 get level(){return tideLevel(this.host.clock.now(),this.host.clock.tidePhase())}
 async load(h:Host){
 this.host=h;this.world=await openWorld(h.assets) as World;this.view=new View(h,this.world)
 const routes=await fetch(h.assets.url('ctg-port/world/routes.json')).then(r=>r.json())
 this.game=new Shift(h,this.world,sitesFrom(this.world.places,this.world.port,routes),routes)
 h.uiRoot.onclick=e=>{const a=(e.target as Element).closest<HTMLElement>('[data-key]')?.dataset.key;if(a)this.game.command(a)}
 await this.view.start(this.p,this.level);h.events.emit('district:ready')
 }
 contains(at:LonLat){
 const [x,z]=this.world.geo.toGame(at.lon,at.lat)
 return x>=0&&z>=0&&x<=9216&&z<=10240
 }
 enter(at:LonLat,from:string){
 if(from!=='start'){const [x,z]=this.world.geo.toGame(at.lon,at.lat);warp(this.p,x,z);void this.view.rebuild(this.p,this.level,50)}
 this.dirty=true
 }
 step(dt:number){
 if(this.view.busy&&Math.hypot(this.p.x-this.view.centre.x,this.p.z-this.view.centre.z)>80)return
 this.game.step(dt,this.view.region)
 if(!this.atExit){for(const door of this.doors){
 if(Math.hypot(door.game[0]-this.p.x,door.game[1]-this.p.z)<12){
 this.atExit=true;this.host.events.emit('district:leave',{door,at:this.leave()});break
 }
 }}else if(this.doors.every(d=>Math.hypot(d.game[0]-this.p.x,d.game[1]-this.p.z)>20))this.atExit=false
 }
 render(a:number){
 const h=this.host,t=h.clock.now()
 if(t>=this.next||this.dirty||this.game.dirty){this.dirty=false;this.game.dirty=false;this.next=t+SHIFT.hudS
 const html=hud(this.game);if(html!==this.previous){this.previous=html;paint(h.uiRoot,html)}}
 this.view.update(this.game)
 return this.view.draw(this.p,a,t,this.level)
 }
 leave(){const [lon,lat]=this.world.geo.toLonLat(this.p.x,this.p.z);return {lon,lat}}
 atExit=false
 previous=''
 save(){return {safePose:this.leave(),player:{...this.p},run:this.game.r,tally:this.game.tally}}
 
 restore(data:unknown){const d=data as ReturnType<Port['save']>
 this.game.r=d.run;this.game.page='';this.game.action='';this.game.note='';this.game.aim=null;this.game.hint=''
 Object.assign(this.p,player(),d.player??{who:d.run.who==='woman'?'docker_woman':'docker'})
 if(d.tally)this.game.tally=d.tally
 void this.view.dress(this.p);this.dirty=true}
 dispose(){this.view.dispose();this.host.uiRoot.replaceChildren()}
}
