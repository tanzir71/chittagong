import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import type {Host} from '../../district'
import {propMat,PAVE} from './look.js'

export class Kit {
 private files=new Map<string,string>()
 private loader=new GLTFLoader()
 private loaded=new Map<string,Promise<T.Group>>()
 private merged=new Map<string,T.BufferGeometry>()
 constructor(readonly assets:Host['assets']){}
 async init(){
 const list=await fetch(this.assets.url('ctg-port/models/manifest.json')).then(r=>r.json())
 for(const m of list)this.files.set(m.name,m.file)
 }
 get(k:string){
 if(!this.loaded.has(k))this.loaded.set(k,this.loader.loadAsync(this.assets.url('ctg-port/models/'+this.files.get(k))).then(({scene})=>{
 scene.traverse(o=>{
 if(['lower_sit','hat_mathal','hat_gamcha','cargo'].includes(o.name))o.visible=false
 if(o instanceof T.Mesh){o.material=propMat;o.castShadow=o.receiveShadow=true}
 })
 scene.updateMatrixWorld(true);return scene}))
 return this.loaded.get(k)!
 }
 async geometry(k:string){
 if(!this.merged.has(k)){
 const geos:T.BufferGeometry[]=[]
 if(k==='lane_line'){
 const g=new T.BoxGeometry(.18,.03,17.6), c=new T.Color(PAVE.line)
 const a=new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3)
 for(let i=0;i<a.count;i++)a.setXYZ(i,c.r,c.g,c.b)
 g.setAttribute('color',a);geos.push(g)
 }else{
 const model=await this.get(k)
 model.traverseVisible(o=>{if(o instanceof T.Mesh){
 const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
 geos.push(g.applyMatrix4(o.matrixWorld))
 }})
 }
 this.merged.set(k,geos.length===1?geos[0]:mergeGeometries(geos))
 }
 return this.merged.get(k)!
 }
 dispose(){
 for(const g of this.merged.values())g.dispose()
 for(const p of this.loaded.values())void p.then(o=>o.traverse(m=>{if(m instanceof T.Mesh)m.geometry.dispose()}))
 }
}
export function batch(kit:Kit,root:T.Group){
 const groups=new Map<string,{matrix:T.Matrix4,color:string|null}[]>(),d=new T.Object3D()
 function put(k:string,x:number,y:number,z:number,ry=0,s=1,color:string|null=null){
 d.position.set(x,y,z);d.rotation.y=ry;d.scale.setScalar(s);d.updateMatrix()
 if(!groups.has(k))groups.set(k,[])
 groups.get(k)!.push({matrix:d.matrix.clone(),color})
 }
 async function flush(){
 await Promise.all([...groups].map(async ([key,list])=>{
 const im=new T.InstancedMesh(await kit.geometry(key),propMat,list.length)
 im.castShadow=key!=='lane_line';im.receiveShadow=true;im.name=key;im.userData.shared=true
 const c=new T.Color()
 list.forEach(({matrix,color},i)=>{im.setMatrixAt(i,matrix);if(color)im.setColorAt(i,c.set(color))})
 root.add(im)
 }))
 }
 return {put,flush}
}
export function clearPatch(root:T.Group){
 root.removeFromParent()
 root.traverse(m=>{
 if(m instanceof T.InstancedMesh)m.dispose()
 if(!(m instanceof T.Mesh)||m.userData.shared)return
 m.geometry.dispose()
 if(m.material!==propMat){
 if(m.material instanceof T.ShaderMaterial){m.material.uniforms.uS.value.dispose();m.material.uniforms.uT.value.dispose()}
 m.material.dispose()
 }
 })
}
