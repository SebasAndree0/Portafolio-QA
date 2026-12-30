export type BoxWeight={id:string;kg:number};
export const DEFAULT_GROUP_PATTERN=[9,12,9,15];
export const MAX_BOXES=100000;
const round=(n:number)=>Math.round(n*1000)/1000;
/** Preserve the old scale shorthand: 912 = 9.12; 1215 = 12.15; 12 = 12 kg. */
export function parseBoxWeight(raw:string):number{
 const s=raw.trim();
 if(!/^\d{1,4}(?:[.,]\d{1,3})?$/.test(s))throw Error('Peso inválido: '+raw);
 const kg=s.includes('.')||s.includes(',')?Number(s.replace(',','.')):s.length<=2?Number(s):Number(s)/100;
 if(!Number.isFinite(kg)||kg<=0||kg>32)throw Error('Peso fuera de 0–32 kg: '+raw);
 return round(kg);
}
export function parseWeightList(raw:string):{weights:number[];rejected:string[]}{
 const items=raw.split(/[\s;+]+/).filter(Boolean),weights:number[]=[],rejected:string[]=[];
 for(const item of items){try{weights.push(parseBoxWeight(item))}catch{rejected.push(item)}}
 return {weights,rejected};
}
export function validateGroupPattern(groups:number[]):number[]{
 if(!Array.isArray(groups)||!groups.length||groups.length>20||groups.some(n=>!Number.isInteger(n)||n<1||n>1000)||groups.reduce((a,n)=>a+n,0)>1000)throw Error('Usa grupos de cajas enteras positivas (máximo 20 grupos y 1.000 cajas por secuencia).');
 return [...groups];
}
export function parseGroupPattern(raw:string):number[]{
 const s=raw.trim();
 if(!/^\d+(?:\s*(?:\+|,|;|\s)\s*\d+)*$/.test(s))throw Error('Escribe grupos como 9 + 12 + 9 + 15.');
 return validateGroupPattern(s.split(/[+,;\s]+/).filter(Boolean).map(Number));
}
export function boxGroup(index:number,pattern:number[]){
 const cycle=pattern.reduce((n,x)=>n+x,0);let pos=index%cycle,start=0;
 for(let i=0;i<pattern.length;i++){if(pos<pattern[i])return {number:i+1,cycle:Math.floor(index/cycle),index:Math.floor(index/cycle)*pattern.length+i,from:Math.floor(index/cycle)*cycle+start+1,to:Math.floor(index/cycle)*cycle+start+pattern[i]};pos-=pattern[i];start+=pattern[i]}
 return {number:1,cycle:0,index:0,from:1,to:pattern[0]};
}
export function boxTotals(weights:BoxWeight[]){return {boxes:weights.length,kg:round(weights.reduce((n,b)=>n+b.kg,0))}}
export function checkedBoxWeights(weights:BoxWeight[]):BoxWeight[]{
 if(!weights.length||weights.length>MAX_BOXES||new Set(weights.map(b=>b.id)).size!==weights.length||weights.some(b=>!b.id||!Number.isFinite(b.kg)||b.kg<=0||b.kg>32||Math.abs(b.kg-round(b.kg))>1e-8))throw Error('Registra pesos individuales válidos (entre 0 y 32 kg por caja).');
 return weights.map(b=>({id:b.id,kg:round(b.kg)}));
}
