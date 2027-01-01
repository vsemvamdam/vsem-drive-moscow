import {archive} from './archive.ts'
import {avi} from './avi.ts'
import {ber} from './ber.ts'
import {bir} from './bir.ts'
import type {Street} from './street-kit.ts'

export const mallId='w27811019'
export const streets:Street[]=[avi,ber,bir,archive]
export const observedFacades=Object.fromEntries(streets.flatMap(s=>Object.entries(s.facades??{})))
export const observedTrees=streets.flatMap(s=>(s.trees||[]).map(([x,z,height,crown])=>({
 id:'survey-'+x+'_'+z,p:[x,z] as [number,number],height,crown,radius:Math.min(.23,.015*height),estimated:true
})))
