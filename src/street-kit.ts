type Put=(u:number,y:number,d:number,w:number,h:number,t:number,color:string,roll?:number,yawOffset?:number)=>void
type Label=(u:number,y:number,d:number,w:number,h:number,text:string,bg:string,fg:string)=>void
type Block=(x:number,z:number,y:number,w:number,h:number,d:number,yaw:number,col:string,roll?:number)=>void
type Sign=(x:number,z:number,y:number,w:number,h:number,yaw:number,text:string,bg:string,fg:string)=>void
type Span=(id:string,start:number,end:number,draw:(length:number,height:number,put:Put,label:Label)=>void,followGrade?:boolean)=>void
export type Street={
 // Building edge, start and end along it, near and far offsets in metres.
 paving?:[string,number,number,number,number,number,number,'concrete'|'paving_stones'|'asphalt'][]
 facades?:Record<string,{style:string,colors:string[]}>
 estimatedRetail?:Record<string,number[]>
 trees?:[number,number,number,number][]
 detail?:(tools:{box:Block,sign:Sign,span:Span})=>void
}
