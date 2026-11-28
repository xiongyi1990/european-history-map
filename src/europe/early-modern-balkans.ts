import cores from './early-modern-balkans-cores.json';
import states from './early-modern-balkans-states.json';
import {medievalTransitionFrames} from './medieval-transition';
import type {PartitionRealm} from './frankish-partitions';
import type {ReadingReference} from './course-sources';
export const balkanComparisonIds=['belgrade','acorinth','methoni','durres','shkoder','lezhe','cetatea-alba','chilia'];
export const balkanReading:ReadingReference[]=[
 {chapter:206,pages:[1761,1761],note:'重读米斯特拉位置及1453围城背景；地方统治延续与1460投降另核，不以首都失守代表全部地域同年变化。'},
 {chapter:206,pages:[1764,1764],note:'重读巴尔干征服的宽泛概括；塞尔维亚1459、摩里亚1460、波斯尼亚1463、沿海1478/1479/1501分开核验，不能作为逐年实控疆界。'},
];
const spatial=Object.fromEntries(medievalTransitionFrames.find(f=>f.year===1453)!.realms.map(r=>[r.id,r]));
export const balkanState=(year:number)=>states.find(s=>s.year===year);
export function balkanCommunity(id:string,y:number){
 let people='君主、城堡守军、地方贵族、教会、商人与城乡居民有不同身份；本批没有完整居民构成或祖源比例。';
 let language='原始文书、宗教礼仪和居民口语须分别核验；本年完整口语分布仍未补齐。';
 let sources:string[]=[];
 if(id==='tarnovo-late'){
  people=y<1485?'尚未把1479税册当作本年人口实录；奥斯曼地方官、宗教社群与税役户的身份各不相同。':'1479税册区分穆斯林与基督徒税役户及商人，属于特定年代和登记制度，不能换算成本年全体居民的人种比例。';
  if(y>=1517)people+='1516另有一册，不能把两个登记年的变化理解为自然人口增长或全体改宗。';
  language='税册按税役与宗教类别登记，不直接记录全体居民母语；现代土耳其语研究文章的语言也不是15世纪口语普查。';sources=['emBalkanTarnovo'];
 }
 if(id==='vidin-late'){
  people='1455税册记载不同宗教税役户；这是本城特定登记年的制度材料，'+(y===1455?'也不能等同所有居民都被完整计入。':'不能自动充作本年城市人口数字。')+'驻军、地方官与城乡税役户仍要分开。';
  language='税册宗教户别不是语言或祖源分类；不据奥斯曼主权给全城填一种母语。';sources=['emBalkanVidin'];
 }
 if(id==='albania-late'){
  people='地方领主、那不勒斯宗主/驻堡人员、威尼斯官员和奥斯曼臣民身份按时点分开；领主联盟不构成一个现代民族国家。';
  language=y<1469?'1462马特教会会议的拉丁文文书嵌有阿尔巴尼亚语洗礼语；这是后来一份礼仪证据，不能倒填本年各城口语。':'1462马特教会会议拉丁文文书嵌有阿尔巴尼亚语洗礼语，说明具体礼仪与书写场景；不等于本核心或每座沿海城市人人只有这一种母语。';sources=['emBalkanIOS','emBalkanFormula'];
 }
 return {people,language,sources};
}
export function earlyModernBalkanRealms(year:number,moment:string):PartitionRealm[]{
 const s=balkanState(year);if(!s)return [];
 const cells=s.realms as Record<string,{ruler:string;status:string}>;
 return cores.map(c=>{
  const a=spatial[c.id],cell=cells[c.id],community=balkanCommunity(c.id,year);
  const ottoman=['tarnovo-late','vidin-late'].includes(c.id)||(c.id==='serbia-late'&&year>=1461)||(c.id==='morea-late'&&year>=1461)||(c.id==='albania-late'&&year>=1485);
  const color=(c.id==='bosnia-late'&&year>=1469)||(c.id==='serbia-late'&&year===1455)?'#8b8072':ottoman?spatial.straits.color:c.id==='albania-late'&&[1469,1477].includes(year)?spatial['venice-late'].color:a.color;
  return {id:c.id,name:c.name,ruler:cell.ruler,status:cell.status,dates:moment,color,coords:a.coords,bounds:a.bounds,geography:c.geography,parts:c.parts,
   people:community.people,language:community.language,places:c.cities.map(p=>[p.id,p.name+(balkanComparisonIds.includes(p.id)?'：块外比较':'')] as [string,string])};
 });
}
