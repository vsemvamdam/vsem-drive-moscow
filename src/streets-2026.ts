import {ras} from './ras.ts'
import {ryb} from './ryb.ts'
import {pes2} from './pes2.ts'
import {rn} from './rn.ts'
import {kar} from './kar.ts'
import {lenNext} from './lenNext.ts'
import {birNext} from './birNext.ts'
import {peski} from './peski.ts'
import {khor} from './khor.ts'
import {vasil} from './vasil.ts'
import {opolSouth} from './opolSouth.ts'
import {volok} from './volok.ts'
import {zhiv} from './zhiv.ts'
import {leningrad} from './leningrad.ts'
import {kuus} from './kuus.ts'
import {tukh} from './tukh.ts'
import {opolcheniya} from './opolcheniya.ts'
import {zhukova} from './zhukova.ts'
import {khpark} from './khpark.ts'
import {field16} from './field16.ts'
import {field19} from './field19.ts'
import {square} from './square.ts'
import {archive} from './archive.ts'
import {avi} from './avi.ts'
import {ber} from './ber.ts'
import {bir} from './bir.ts'
import type {Street} from './street-kit.ts'

export const mallId='w27811019'
export const streets:Street[]=[avi,ber,bir,archive,field16,field19,square,khpark,zhukova,opolcheniya,tukh,zhiv,leningrad,kuus,khor,vasil,opolSouth,volok,peski,birNext,lenNext,kar,ras,ryb,pes2,rn]
export const observedFacades=Object.fromEntries(streets.flatMap(s=>Object.entries(s.facades??{})))
export const observedTrees=streets.flatMap(s=>(s.trees||[]).map(([x,z,height,crown])=>({
 id:'survey-'+x+'_'+z,p:[x,z] as [number,number],height,crown,radius:Math.min(.23,.015*height),estimated:true
})))
