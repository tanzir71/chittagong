import {populate} from './populate'
import {weather} from './year'
import {list,trim,roll,loaded} from '../sim/lighter'
import {Rig} from './rig'
import * as T from 'three'
import {buildPatch} from './terrain.js'
import {Kit,batch,clearPatch} from './kit'
import type {Shift} from '../jobs/shift'
import {propMat,U,MOOD,BOX} from './look.js'
import {hash,QUAY_Y} from '../world/world.js'
import {MOVE,CLOCK} from '../tuning'
import type {Host} from '../../district'
import type {World,Region,Berth} from '../world/types'
import type {Player} from '../sim/motion'

export class View {
 scene=new T.Scene()
 camera=new T.OrthographicCamera(-1,1,1,-1,1,1400)
 frame={scene:this.scene,camera:this.camera}
 haze=1
 flood=new T.PointLight('#fff8ec',0,95)
 sun=new T.DirectionalLight()
 sky=new T.HemisphereLight()
 rig:Rig
 kit:Kit
 patch=new T.Group()
 sea=new T.Group()
 traffic=new Map<string,T.InstancedMesh>()
 loading=new Set<string>()
 dummy=new T.Object3D()
 lighter=new T.Group()
 mother=new T.Group()
 rain=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:'#cfdcd8',transparent:true,opacity:.5}))
 storm=false
 boat=new T.Group()
 motor=new T.Group()
 motorised=false
 actor=new T.Group()
 body=new T.Group()
 truck=new T.Group()
 trailer=new T.Group()
 cargo=new T.Group()
 deckHeight=new Map<string,number>()
 bike=new T.Group()
 region!:Region
 busy=false
 centre={x:Infinity,z:Infinity,view:0,level:0}
 width=0; height=0
 viewM=50
 mood=MOOD.day
 constructor(readonly h:Host,readonly w:World){
 this.kit=new Kit(h.assets);this.rig=new Rig(this.scene,this.kit)
 const {sun,scene,sky}=this
 sun.castShadow=true;sun.shadow.mapSize.setScalar(innerWidth<900?1024:2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.12
 scene.add(sun,sun.target,sky,this.actor,this.flood)
 const drops=new Float32Array(600*6)
 for(let i=0;i<600;i++){
 const x=hash(i,22)*168-84,y=hash(i,23)*65-10,z=hash(i,24)*168-84
 drops.set([x,y,z,x-.64,y-1.8,z+.3],6*i)
 }
 this.rain.geometry.setAttribute('position',new T.BufferAttribute(drops,3));scene.add(this.rain)
 this.setMood('day')
 }
 setMood(k:keyof typeof MOOD){
 const m=this.mood=MOOD[k]
 this.sky.color.set(m.sky);this.sky.groundColor.set(m.ground);this.sky.intensity=m.hemiI
 this.sun.color.set(m.sun);this.sun.intensity=m.sunI
 this.scene.background=new T.Color(m.fog)
 const water=this.sea.getObjectByName('water') as T.Mesh<T.BufferGeometry,T.ShaderMaterial>|undefined
 if(water){const u=water.material.uniforms;u.uSunC.value.set(m.sun).multiplyScalar(m.sunI/2.7);u.uHemi.value.set(m.sky).multiplyScalar(m.hemiI/1.75);u.uAmp.value=k==='storm'?1.2:.12}
 U.uTint.value.fromArray(m.tint);U.uFogC.value.set(m.fog)
 }
 async start(p:Player,level:number){
 await this.kit.init()
 await Promise.all([this.rebuild(p,level,MOVE.footViewM),this.dress(p)])
 }
 async dress(p:Player){
 const [human,bike,cab,tail,box]=await Promise.all([p.who,'bicycle','prime_mover','trailer_40','container_40'].map(k=>this.kit.get(k)))
 this.trailer.removeFromParent();this.truck=cab.clone();this.trailer=tail.clone();this.cargo=box.clone()
 this.trailer.add(this.cargo);this.cargo.position.copy(this.trailer.getObjectByName('cargo_0')!.position)
 this.scene.add(this.trailer)
 this.actor.clear();this.body=human.clone();this.bike=bike.clone();this.body.scale.setScalar(MOVE.eyeM);this.actor.add(this.body,this.bike,this.truck)
 const [boat,motor]=await Promise.all(['sampan','motorbike'].map(k=>this.kit.get(k)))
 this.boat=boat.clone();this.motor=motor.clone();this.actor.add(this.boat,this.motor)
 }
 async rebuild(p:Player,level:number,view:number){
 if(this.busy)return
 this.busy=true
 const x=Math.round(p.x/8)*8,z=Math.round(p.z/8)*8,size=Math.ceil((view*Math.max(2.9,innerWidth/innerHeight*1.6)+96)/16)*16
 const patch=new T.Group(),sea=new T.Group()
 try{
 const r=await this.w.region(x,z,size/2+24,level)
 const dry=batch(this.kit,patch,x,z,view),wet=batch(this.kit,sea,x,z,view),seaY=(level-0.5)*2*CLOCK.springAmpM
 const ships=buildPatch(this.w,r,{x,z,size,people:[{}]},patch,this.mood,dry.put,seaY)
 populate(this.w,r,x,z,size,dry.put,wet.put)
 const gate=this.w.place('gate')
 if(Math.hypot(x-gate.x,z-gate.z)<size){
 for(const [k,a,b,ry] of [['sardar',2,-3,-1],['docker_woman',-4,-3,.6],['tally_clerk',-2,-7,0],['lasher',-5,1,2],['bicycle',-6,5,1],['rickshaw',10,-12,-1],['stall_keeper',21,-22,2],['bus',29,7,.7]] as const)dry.put(k,gate.x+a,QUAY_Y,gate.z+b,ry)
 }
 await Promise.all(ships.map(async({b,k,mid}:{b:Berth;k:string;mid:number[]})=>{
 const m=await this.kit.get(k),yaw=Math.atan2(...b.dir),d=k==='feeder'?16.25:15
 const a=mid[0]+b.out[0]*d,c=mid[1]+b.out[1]*d
 const hull=new T.Group();hull.userData.berth=b;hull.name='ship-'+b.id;sea.add(hull)
 const ship=batch(this.kit,hull,x,z,view)
 ship.put(k,a,0,c,yaw);this.deckHeight.set(b.id,m.getObjectByName('bay_1')!.position.y)
 const pt=new T.Vector3(),axis=new T.Vector3(0,1,0),rows=k==='feeder'?10:8
 for(let i=0;i<7;i++){
 const sock=m.getObjectByName('bay_'+i);if(!sock)continue
 sock.getWorldPosition(pt).applyAxisAngle(axis,yaw)
 for(let j=0;j<rows;j++){
 const offset=(j-(rows-1)/2)*2.5
 for(let t=0;t<Math.round((rows===10?3:1)+(hash(i,j,b.a[0]|0)-.5)*2);t++)
 ship.put('container_40',a+pt.x+b.out[0]*offset,pt.y+.3+t*2.62,c+pt.z+b.out[1]*offset,yaw,1,BOX[Math.floor(hash(i,j,t+31)*BOX.length)])
 }
 }
 await ship.flush()
 }))
 const water=patch.getObjectByName('water');if(water){water.position.y=0;sea.add(water)}
 patch.add(sea);await Promise.all([dry.flush(),wet.flush()])
 this.region=r;this.centre={x,z,view,level}
 clearPatch(this.patch);this.patch=patch;this.sea=sea;this.scene.add(patch)
 }finally{this.busy=false}
 }
 update(g:Shift){
 this.rig.update(g,this.sea)
 this.rain.visible=this.storm
 if(this.rain.visible)this.rain.position.set(g.p.x-g.r.min%1*5,7-g.r.min%1*18,g.p.z)
 const storm=g.s?.kind==='storm'
 if(storm!==this.storm){this.storm=storm;this.setMood(storm?'storm':'day')}
 weather(this,g)
 if(document.body.classList.contains('reduced')){this.rain.visible=false;U.uSL.value.w=0}
 this.lighter.visible=g.p.mode==='lighter';this.mother.visible=g.s?.kind==='load'
 if(this.lighter.visible&&!this.lighter.userData.loading){
 this.lighter.userData.loading=true
 void Promise.all([this.kit.get('lighter'),this.kit.get('bulk_carrier')]).then(([l,b])=>{
 this.lighter.add(l.clone());this.mother.add(b.clone());this.scene.add(this.lighter,this.mother)
 })
 }
 if(this.lighter.visible){
 const d=g.r.sim
 this.lighter.position.set(g.p.x,this.sea.position.y,g.p.z)
 this.mother.position.set(g.p.x-28,this.sea.position.y,g.p.z)
 if(this.mother.visible){
 this.lighter.rotation.z=(list(d)+roll(d))*Math.PI/180;this.lighter.rotation.x=trim(d)*Math.PI/180
 const cargo=this.lighter.getObjectByName('cargo')
 if(cargo){cargo.visible=true;cargo.scale.y=Math.max(.01,loaded(d)/d.cap)}
 }
 }
 this.motorised=g.r.tools.bike===2
 for(const im of this.traffic.values())im.count=0
 for(const c of g.traffic.cars){
 const k=c.kind,im=this.traffic.get(k)
 if(!im){
 if(!this.loading.has(k)){this.loading.add(k);void this.kit.geometry(k).then(geo=>{
 const o=new T.InstancedMesh(geo,propMat,40);o.count=0;o.frustumCulled=false;o.castShadow=o.receiveShadow=true
 this.traffic.set(k,o);this.scene.add(o)
 })}
 continue
 }
 const d=this.dummy;d.position.set(c.x,c.y,c.z);d.rotation.y=c.angle;d.updateMatrix()
 im.setMatrixAt(im.count++,d.matrix);im.instanceMatrix.needsUpdate=true
 }
 }
 draw(p:Player,a:number,t:number,level:number){
 const c=this.centre,x=p.px+(p.x-p.px)*a,z=p.pz+(p.z-p.pz)*a,r=this.region,view=p.mode==='lighter'?MOVE.waterViewM:p.mode==='hook'?MOVE.truckViewM:p.mode==='sampan'?MOVE.waterViewM:p.mode==='deck'?MOVE.deckViewM:p.mode==='truck'?MOVE.truckViewM:p.mode==='bike'?MOVE.rideViewM:MOVE.footViewM
 if(!this.busy&&(Math.hypot(c.x-x,c.z-z)>MOVE.refreshM||Math.abs(c.level-level)>MOVE.tideStep||c.view!==view))void this.rebuild(p,level,view)
 const riding=p.mode==='bike'
 const y=(p.mode==='sampan'||p.mode==='lighter')?(level-.5)*2*CLOCK.springAmpM:p.mode==='deck'?(this.deckHeight.get((p as any).berth)??10)+(level-.5)*2*CLOCK.springAmpM+.35:r.isPort(x,z)?QUAY_Y:Math.max(r.height(x,z),r.edge(x,z)>0?2.2:0)
 this.sea.position.y=(level-.5)*2*CLOCK.springAmpM
 this.actor.visible=p.mode!=='hook'&&p.mode!=='lighter';this.actor.position.set(x,y+.14,z);this.actor.rotation.y=p.angle
 this.body.visible=p.mode!=='truck'
 this.truck.visible=this.trailer.visible=p.mode==='truck';this.cargo.visible=p.cargo
 if(this.truck.visible){
 const a=this.truck.getObjectByName('fifth_wheel')!.position,b=this.trailer.getObjectByName('king_pin')!.position
 this.trailer.rotation.y=p.trailer
 this.trailer.position.set(x+Math.sin(p.angle)*a.z-Math.sin(p.trailer)*b.z,y+.14+a.y-b.y,z+Math.cos(p.angle)*a.z-Math.cos(p.trailer)*b.z)
 }
 this.boat.visible=p.mode==='sampan';this.bike.visible=riding&&!this.motorised;this.motor.visible=riding&&this.motorised;this.body.position.y=this.boat.visible?.5:riding?.15:document.body.classList.contains('reduced')?0:Math.abs(Math.sin(p.stride))*.08
 const l=this.body.getObjectByName('leg_l'),rr=this.body.getObjectByName('leg_r')
 if(l&&rr){l.rotation.x=Math.sin(p.stride)*.45;rr.rotation.x=-l.rotation.x}
 this.follow(x,y,z,p,view,t)
 return this.frame
 }
 follow(x:number,y:number,z:number,p:Player,view:number,t:number){
 const {camera,sun,mood:m}=this,r=this.region,canvas=this.h.renderer.domElement
 const aspect=canvas.width/canvas.height
 if(this.width!==canvas.width||this.height!==canvas.height||this.viewM!==view){
 this.width=canvas.width;this.height=canvas.height;this.viewM=view
 camera.left=-view*aspect/2;camera.right=-camera.left;camera.top=view/2;camera.bottom=-view/2;camera.updateProjectionMatrix()
 const d=view*1.35;Object.assign(sun.shadow.camera,{near:1,far:600,left:-d,right:d,top:d,bottom:-d});sun.shadow.camera.updateProjectionMatrix()
 }
 U.uTime.value=t;U.uFocus.value.set(x,0,z);U.uFog.value.set(view*1.45*this.haze,view*2.5*this.haze)
 const edge=r.edge(x,z),lean=Math.max(0,view*.4+edge)*.65
 if(lean&&edge<=0){x-=lean*Math.sign(r.edge(x+8,z)-r.edge(x-8,z))*.7;z-=lean*Math.sign(r.edge(x,z+8)-r.edge(x,z-8))*.7}
 camera.position.set(x+350,y+350,z+350);camera.lookAt(x,y,z)
 const res=sun.shadow.mapSize.x/(view*2.7)
 x=Math.round(x*res)/res;z=Math.round(z*res)/res
 sun.target.position.set(x,0,z);sun.position.set(x+m.dir[0]*220,m.dir[1]*220,z+m.dir[2]*220)
 }
 dispose(){this.rain.geometry.dispose();this.rain.material.dispose();this.rig.dispose();for(const im of this.traffic.values())im.dispose();clearPatch(this.patch);this.kit.dispose();this.sun.shadow.dispose();this.scene.clear()}
}
