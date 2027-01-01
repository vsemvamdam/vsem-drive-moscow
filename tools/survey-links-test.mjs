import {chromium} from 'playwright'
import assert from 'node:assert/strict'

// Check each observation in the game, without following the external links.
const browser=await chromium.launch({channel:'msedge',headless:true})
try{
 const p=await browser.newPage({viewport:{width:1500,height:765}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto('http://127.0.0.1:47831/?day')
 await p.waitForFunction(()=>!!window.drive?.first,null,{timeout:90000})
 await p.keyboard.press('m')
 await p.selectOption('#filter','survey')
 const result=await p.evaluate(async()=>{
   const {records,views,stats}=drive.data.survey
   const objects=new Set(views.flatMap(v=>Object.keys(v.houses)))
   const found=new Set(),err=[],q=document.getElementById('query')
   let pairs=0
   for(const id of objects){
     q.value=id
     q.dispatchEvent(new Event('input',{bubbles:true}))
     const item=document.querySelector('#results button')
     if(!item){err.push([id,'no search result']);continue}
     item.click()
     const picker=document.querySelector('#sight select')
     if(!picker){err.push([id,'no view']);continue}
     for(const v of views.filter(v=>v.houses[id])){
       picker.selectedIndex=records[id].seen.indexOf(v.id)
       picker.dispatchEvent(new Event('change'))
       const url=new URL(document.querySelector('#sight a').href)
       const location=url.searchParams.get('panorama[point]')
       const angle=url.searchParams.get('panorama[direction]')
       if(!document.querySelector('#sight p').textContent.includes(v.houses[id])||
          !picker.selectedOptions[0]?.text.includes(String(v.year))||
          url.hostname!=='yandex.ru'||location!==v.lon+','+v.lat||angle!==v.yaw+','+v.pitch){
         err.push([id,v.id])
       }else{found.add(v.id);pairs++}
     }
     await new Promise(r=>requestAnimationFrame(r))
   }
   return {objects:objects.size,views:found.size,pairs,expected:[stats.partial,stats.views],err}
 })
 console.log(result)
 assert.deepEqual(result.err,[])
 assert.deepEqual([result.objects,result.views],result.expected)
 assert.deepEqual(errors,[])
}finally{await browser.close()}
