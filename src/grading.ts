/** Match the crossfall of an approaching lane to the flat deck, keeping the
 * original centre-line longitudinal profile and terrain beyond the last 12 m. */
type Way={nodes:string[],pts:[number,number][],offset:number[],deckEstimate?:number}
type Ground=(x:number,z:number)=>number
const shared = new WeakMap<Way,(number|undefined)[]>()
export function prepareDecks(roads:Way[]) {
 const levels = new Map<string,number>()
 for(const r of roads)if(r.deckEstimate!=null){
  levels.set(r.nodes[0],r.deckEstimate)
  levels.set(r.nodes[r.nodes.length-1],r.deckEstimate)
 }
 for(const r of roads){
  if(r.deckEstimate!=null || !r.nodes.some(n=>levels.has(n)))continue
  shared.set(r,r.nodes.map(n=>levels.get(n)))
 }
}
// i is the second vertex of the segment. The common routine is used for
// rendering, wheel contact and spawn, which can be several lanes off axis.
export function roadway(r:Way,i:number,t:number,x:number,z:number,ground:Ground,lift=0,h=ground(x,z)) {
 if(r.deckEstimate != null)return r.deckEstimate+lift
 const offset=r.offset[i-1]+t*(r.offset[i]-r.offset[i-1])
 const ends=shared.get(r)
 if(!ends || (ends[i-1]==null&&ends[i]==null))return h+lift+offset
 const a=r.pts[i-1],b=r.pts[i]
 const edge=ends[i-1]!=null&&(ends[i]==null||t<=.5)?i-1:i
 const f=edge===i?t:1-t
 const d=(1-f)*Math.hypot(b[0]-a[0],b[1]-a[1])
 if(d>=12)return h+lift+offset
 const p=r.pts[edge],e=ends[edge]!-r.offset[edge]-ground(p[0],p[1])
 const center=ground(a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]))
 let weight=1-d/12
 if(ends[i-1]==null||ends[i]==null)weight=Math.min(weight,f*1.8)
 return h+lift+offset+(center-h+e)*weight*weight*(3-2*weight)
}
