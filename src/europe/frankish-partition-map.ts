import {balkanComparisonIds} from './early-modern-balkans';
import balkanCores from './early-modern-balkans-cores.json';
import {expansionComparisonIds} from './early-modern-expansion';
import expansionCores from './early-modern-expansion-cores.json';
import earlyModernCores from './early-modern-cores.json';
import geometry from './frankish-partition-geometry.json';
import successorLoaders from 'virtual:successor-geometry';
import {partitionAt,partitionRealmAt} from './frankish-partitions';
import type {AreaLabel} from '../greek/GreekMap';
export const partitionMapBounds:[[number,number],[number,number]]=[[-4,40.8],[17,55]];
export function partitionBoundsAt(year:number):[[number,number],[number,number]]{return year>=1455?[[-11,35.4],[43,64.4]]:year>=1360?[[-10,35.4],[43,64.4]]:year>=1285?[[-6.8,35.8],[19,59.4]]:year>=1190?[[-6,35.8],[19,56]]:partitionMapBounds;}
type SuccessorFeature=(typeof geometry.features)[number];
const successorByYear=new Map<number,SuccessorFeature[]>();
const successorPending=new Map<number,Promise<void>>();
/** True when the year needs no lazy geometry or it has already arrived. */
export function partitionGeometryReady(year:number){return !(year in successorLoaders)||successorByYear.has(year);}
/** Fetch one year's successor-state geometry (small chunk) and cache it. */
export function loadPartitionGeometry(year:number):Promise<void>{
 if(partitionGeometryReady(year))return Promise.resolve();
 let p=successorPending.get(year);
 if(!p){p=(successorLoaders as Record<number,()=>Promise<SuccessorFeature[]>>)[year]().then(f=>{successorByYear.set(year,f);}).finally(()=>successorPending.delete(year));successorPending.set(year,p);}
 return p;
}
export function partitionGeometryYears(){return Object.keys(successorLoaders).map(Number);}
export function partitionAreas(year:number):GeoJSON.FeatureCollection {
 const frame=partitionAt(year);
 return {type:'FeatureCollection',features:!frame?[]:[...geometry.features,...(successorByYear.get(year)??[])].filter(f=>f.properties.year===year).map(f=>{const r=partitionRealmAt(year,f.properties.id)!;return {...f,properties:{...f.properties,name:r.name,atlasId:'partition:'+r.id,atlasColor:r.color,schematic:true}}})} as GeoJSON.FeatureCollection;
}
const labelHints:Record<string,{name:string;coords:[number,number]}>={
 'west-francia':{name:'西法兰克',coords:[1.8,47.2]},
 'middle-francia':{name:'中部王国',coords:[6.1,49.8]},
 'lotharingia':{name:'洛塔林吉亚',coords:[6.1,49.8]},
 'east-francia':{name:'东法兰克',coords:[10.9,52.2]},
 'provence':{name:'普罗旺斯',coords:[4.9,44.5]},
 'italy':{name:'意大利王国',coords:[11.6,44.2]},
};
const successorLabelHints:Record<string,{name:string;coords:[number,number]}>={
 'west-francia':{name:'西法兰克',coords:[1.7,47.2]},
 'east-francia':{name:'东部王国',coords:[10.0,51.4]},
 'lotharingia':{name:'洛塔林吉亚',coords:[5.0,51.6]},
 'upper-burgundy':{name:'上勃艮第',coords:[6.7,46.6]},
 'provence':{name:'下勃艮第',coords:[4.9,44.5]},
 'burgundy':{name:'勃艮第王国',coords:[5.6,44.9]},
 'italy':{name:'意大利王国',coords:[10.7,44.4]},
};
const lateLabelHints:Record<string,{name:string;coords:[number,number]}>= {
 england:{name:'英格兰',coords:[-2,53.2]},scotland:{name:'苏格兰',coords:[-4.1,57]},flanders:{name:'佛兰德',coords:[3.1,51.35]},bohemia:{name:'波希米亚',coords:[15,49.2]},gascony:{name:'加斯科涅',coords:[-.55,44.15]},
 lotharingia:{name:'低地—洛林',coords:[6.1,49.5]},burgundy:{name:'勃艮第—罗讷河',coords:[5.4,44.8]},italy:{name:'北中部意大利',coords:[11.6,43.4]},
};
export function partitionLabels(year:number):AreaLabel[]{return (partitionAt(year)?.realms??[]).map(r=>{
 const transition:Record<string,{name:string;coords:[number,number]}>={'albania-late':{name:'阿尔巴尼亚：克鲁亚',coords:[20.0,41.6]},'moldavia-late':{name:'摩尔达维亚',coords:[26.45,47.9]},'morea-late':{name:'摩里亚：米斯特拉',coords:[22.4,37.3]},'wallachia-late':{name:'瓦拉几亚',coords:[25.2,45.3]},'brabant-late':{name:'布拉班特',coords:[4.85,51.0]},'holland-late':{name:'荷兰与泽兰',coords:[4.65,52.4]},'hainaut-late':{name:'埃诺',coords:[3.85,50.23]},lotharingia:{name:'洛林及其他地域',coords:[6.15,49.5]},'milan-late':{name:'米兰',coords:[9.15,45.7]},'florence-late':{name:'佛罗伦萨',coords:[11.45,43.4]},'venice-late':{name:'威尼斯',coords:[12.5,45.8]},'genoa-late':{name:'热那亚',coords:[9,44.55]},italy:{name:'意大利其他地域',coords:[11.4,44.45]},'serbia-late':{name:'塞尔维亚地域',coords:[20.9,43.7]},'bosnia-late':{name:'波斯尼亚',coords:[17.8,44.5]},'tarnovo-late':{name:'特尔诺沃',coords:[25.3,43.3]},'vidin-late':{name:'维丁',coords:[23.1,44.1]},'moscow-rus':{name:'莫斯科—弗拉基米尔',coords:[39,55.1]},'tver-rus':{name:'特维尔',coords:[35.8,57.65]},'novgorod-rus':{name:'诺夫哥罗德',coords:[32,59.2]},'pskov-rus':{name:'普斯科夫',coords:[28.4,56.9]},'denmark-late':{name:'丹麦',coords:[10.1,56.3]},'norway-late':{name:'挪威',coords:[7.2,61.7]},'sweden-late':{name:'瑞典',coords:[15.6,60.5]},'castile-crown':{name:'卡斯蒂利亚王冠',coords:[-4.7,40.1]},'aragon-crown':{name:'阿拉贡王冠',coords:[.5,40.6]},'portugal-late':{name:'葡萄牙',coords:[-8.1,39.2]},'navarre-late':{name:'纳瓦拉',coords:[-1.55,42.7]},'granada-late':{name:'格拉纳达',coords:[-3.3,37.2]},burgundy:{name:'罗讷河地域',coords:[5.4,44.8]},'burgundy-duchy':{name:'勃艮第公国',coords:[4.6,47.2]},poland:{name:'波兰',coords:[20.2,51.6]},lithuania:{name:'立陶宛',coords:[25.2,55.5]},hungary:{name:'匈牙利',coords:[19.6,47.3]},straits:{name:'海峡：东罗马与奥斯曼',coords:[28.5,42]},'south-italy':{name:'那不勒斯王国',coords:[15.7,40.8]}};
 if(year>=1455&&['serbia-late','bosnia-late','morea-late','albania-late','tarnovo-late','vidin-late'].includes(r.id)){const names:Record<string,string>={'serbia-late':year===1455?'摩拉瓦：分层地域':'奥斯曼：摩拉瓦地域','bosnia-late':year<1463?'波斯尼亚王国':'波斯尼亚：两方据点','morea-late':year<1460?'摩里亚地方统治':'奥斯曼：米斯特拉','albania-late':year<1466?'克鲁亚地方领地':year<1478?'威尼斯：克鲁亚堡':'奥斯曼：克鲁亚','tarnovo-late':'奥斯曼：特尔诺沃','vidin-late':'奥斯曼：维丁'};return {id:'partition:'+r.id,name:names[r.id],coords:r.coords,color:r.color,minZoom:['albania-late','vidin-late'].includes(r.id)?4.2:2.8};}
 if(year>=1455&&r.id==='straits')return {id:'partition:'+r.id,name:'奥斯曼：海峡核心',coords:[28.5,42],color:r.color,minZoom:1.8};
 if(year>=1455&&r.id==='moscow-rus')return {id:'partition:'+r.id,name:'莫斯科大公国',coords:[39,55.1],color:r.color,minZoom:1.8};
 if(year>=1455&&r.id==='east-francia')return {id:'partition:'+r.id,name:'帝国诸侯与城市',coords:[10,51.2],color:r.color,minZoom:1.8};
 if(year>=1492&&r.id==='granada-late')return {id:'partition:'+r.id,name:'格拉纳达（卡斯蒂利亚）',coords:[-3.3,37.2],color:r.color,minZoom:3.8};
 const late=year>=1360?(transition[r.id]??lateLabelHints[r.id]):year>=1285?lateLabelHints[r.id]:undefined;
 return {id:'partition:'+r.id,name:late?.name??(year>=1190&&r.id==='sicily'?(year>=1282?'西西里岛':'西西里王国'):year>=1190&&r.id==='south-italy'?'南部大陆（安茹）':year>1000&&r.id==='east-francia'?'德意志王权':year>1000&&r.id==='west-francia'?'法兰西':(year>=900?successorLabelHints[r.id]?.name:labelHints[r.id]?.name)??r.name),coords:late?.coords??(year>=900?successorLabelHints[r.id]?.coords:labelHints[r.id]?.coords)??r.coords,color:r.color,minZoom:year>=1360&&['brabant-late','holland-late','hainaut-late','albania-late'].includes(r.id)?4.2:year>=1360?1.8:2.5};
});}
export function partitionPlaceIds(year:number):string[]{return partitionAt(year)?[...new Set([...partitionAt(year)!.realms.flatMap(r=>r.places.map(([id])=>id)),...(partitionAt(year)!.electors??[]).map(e=>e.placeId),...(partitionAt(year)!.focusPlaces??[]).map(p=>p.placeId),...(year<1455?['arles']:[])])]:[];}
// Some linked cities are comparisons, not members. Never infer political color from a link.
export function partitionCityRealmAt(year:number,id:string){
 if(!partitionAt(year))return undefined;
 if(year>=1455){if(['rome','wittenberg',...expansionComparisonIds,...balkanComparisonIds].includes(id))return undefined;const c=[...earlyModernCores,...expansionCores,...balkanCores].find(c=>c.cities.some(p=>p.id===id));return c?partitionRealmAt(year,c.id):undefined;}
 if(year>=1360){const local=id==='kruja'?'albania-late':['suceava','siret','baia'].includes(id)?'moldavia-late':id==='mystras'?'morea-late':['curtea-de-arges','targoviste'].includes(id)?'wallachia-late':undefined;if(local)return partitionRealmAt(year,local);const member=['brussels','leuven'].includes(id)?'brabant-late':id==='antwerp'?(year<=1402?'flanders':'brabant-late'):['the-hague','delft','leiden','gouda','middelburg'].includes(id)?'holland-late':['mons','valenciennes'].includes(id)?'hainaut-late':['bruges','ghent','ypres'].includes(id)?'flanders':undefined;if(member)return partitionRealmAt(year,member);}
 if(year>=900){const member=id==='paris'?'west-francia':['regensburg','magdeburg','augsburg'].includes(id)?'east-francia':id==='aachen'?'lotharingia':id==='pavia'?(year>=1360?'milan-late':'italy'):['lyon','arles'].includes(id)?(year>=951?'burgundy':'provence'):undefined;return member?partitionRealmAt(year,member):undefined;}
 const member=id==='paris'?'west-francia':id==='regensburg'?'east-francia':id==='aachen'?(year===843?'middle-francia':year===855?'lotharingia':'east-francia'):id==='pavia'?(year===843?'middle-francia':'italy'):id==='lyon'?(year===843?'middle-francia':year===870?'west-francia':'provence'):id==='arles'?(year===843?'middle-francia':year===870?'italy':'provence'):undefined;
 return member?partitionRealmAt(year,member):undefined;
}

export function partitionCityLabel(year:number,id:string):string|undefined{if(year<900||!partitionAt(year))return undefined;return ({lyon:"里昂",arles:"阿尔勒"} as Record<string,string>)[id];}
