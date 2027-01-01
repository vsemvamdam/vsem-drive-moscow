// A hosted copy has no write API. Its corrections are scoped to this path.
// START.cmd serves the root from 127.0.0.1 with a separate local file.
export const onPC=location.hostname==='127.0.0.1'&&location.pathname==='/'&&location.protocol==='http:'
const prefix=onPC?'':'vsem-drive-moscow:'+new URL('.',location.href).pathname+':'
const cache=new Map<string,string>()
export function option(key:string){
 try{return localStorage.getItem(prefix+key)}catch{return cache.get(key)??null}
}
export function storeOption(key:string,value:string){
 try{localStorage.setItem(prefix+key,value);return true}
 catch{cache.set(key,value);return false}
}
export async function readEdits(){
 try{
  if(onPC)return await (await fetch('./edits')).json()
  return JSON.parse(option('edits')||'{}')
 }catch{return {}}
}
export async function saveEdits(edits:object){
 const body=JSON.stringify(edits)
 if(!onPC){
  if(!storeOption('edits',body))throw Error('storage')
  return
 }
 const res=await fetch('./edits',{method:'POST',headers:{'Content-Type':'application/json'},body})
 if(!res.ok)throw Error('local edit')
}
