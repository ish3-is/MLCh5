export type Point={id:number;x:number;y:number;label:'A'|'B'};
export const distance=(a:{x:number;y:number},b:{x:number;y:number})=>Math.hypot(a.x-b.x,a.y-b.y);
export function neighbors(points:Point[],query:{x:number;y:number},k:number){if(!Number.isInteger(k)||k<1||k>points.length)throw Error('Invalid K');return [...points].sort((a,b)=>distance(a,query)-distance(b,query)||a.id-b.id).slice(0,k)}
export function vote(points:Pick<Point,'label'>[]){const a=points.filter(p=>p.label==='A').length,b=points.length-a;return {A:a,B:b,result:a===b?'Tie':a>b?'A':'B'} as const}
export function average(values:number[]){if(!values.length)throw Error('No values');return values.reduce((a,b)=>a+b,0)/values.length}
export function normalize(value:number,min:number,max:number){return max===min?0:(value-min)/(max-min)}
export function rank(points:Point[],query:{x:number;y:number}){return [...points].sort((a,b)=>distance(a,query)-distance(b,query)||a.id-b.id)}
export const pixelDistance=(a:string,b:string)=>{if(a.length!==b.length)throw Error('Mismatched pixels');return Math.sqrt([...a].reduce((sum,v,i)=>sum+Math.pow(Number(v)-Number(b[i]),2),0))};
