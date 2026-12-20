import type {Host,DistrictModule,Door,LonLat} from '../district'
import doors from '../doors.json'
import {View} from './render/view'
import {openWorld} from './world/world.js'
import type {World} from './world/types'
import {move,player,warp} from './sim/motion'
import {tideLevel} from './jobs/clock'
import {hud} from './ui/hud'
export class Port implements DistrictModule {
 readonly id='ctg-port'
 readonly name={en:'Chittagong Port',bn:'চট্টগ্রাম বন্দর'} as const
 readonly bounds={west:91.68,east:91.948,north:22.413,south:22.136}
 readonly doors=doors as Door[]
 host!:Host
 world!:World
 view!:View
 p=player()
 dirty=true
 next=0
 get level(){return tideLevel(this.host.clock.now(),this.host.clock.tidePhase())}
 async load(h:Host){
 this.host=h;this.world=await openWorld(h.assets) as World;this.view=new View(h,this.world)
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
 const p=this.p,h=this.host
 p.px=p.x;p.pz=p.z
 if(h.input.pressed('bike')){p.mode=p.mode==='bike'?'foot':'bike';this.dirty=true}
 move(h,this.world,this.view.region,p,this.level,dt)
 }
 render(a:number){
 const h=this.host,t=h.clock.now()
 if(t>=this.next||this.dirty){this.dirty=false;this.next=t+.5;h.uiRoot.innerHTML=hud(h,this.world,this.p)}
 return this.view.draw(this.p,a,t,this.level)
 }
 leave(){const [lon,lat]=this.world.geo.toLonLat(this.p.x,this.p.z);return {lon,lat}}
 save(){return {safePose:this.leave(),player:{...this.p}}}
 restore(data:unknown){Object.assign(this.p,(data as ReturnType<Port['save']>).player)}
 dispose(){this.view.dispose();this.host.uiRoot.replaceChildren()}
}
