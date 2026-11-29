import western from './early-modern-cores.json';
import expansion from './early-modern-expansion-cores.json';
import balkans from './early-modern-balkans-cores.json';
import data from './early-modern-key-states.json';
import {medievalTransitionFrames} from './medieval-transition';
import {expansionComparisonIds} from './early-modern-expansion';
import {balkanComparisonIds} from './early-modern-balkans';
import {earlyModernSources} from './early-modern-sources';
import {earlyModernExpansionSources} from './early-modern-expansion-sources';
import {earlyModernBalkanSources} from './early-modern-balkans-sources';
import {earlyModernKeySources} from './early-modern-key-sources';
import type {PartitionFrame,PartitionRealm} from './frankish-partitions';
import type {ReadingReference} from './course-sources';
export interface KeyFact {text:string;sources:string[]}
export interface KeyCell {ruler:string;status:string;sources:string[];parts?:string[];cities?:Record<string,KeyFact>;communities?:Record<string,{people?:KeyFact;language?:KeyFact}>;people?:KeyFact;language?:KeyFact}
export interface KeyState {year:number;event:string;moment:string;summary:string;change:string;focus:string[][];realms:Record<string,KeyCell>}
export const keyYearStates=data as KeyState[];
export const keyYearCores=[...western,...expansion,...balkans].map(c=>c.id==='florence-late'?{...c,cities:[...c.cities,{id:'pisa',name:'比萨',displayName:'Pisa',location:'今意大利托斯卡纳阿尔诺河下游，佛罗伦萨以西、近第勒尼安海；不在本图佛罗伦萨固定核心内。'}]}:c);
export const keyYearComparisonIds=['rome','wittenberg','pisa',...expansionComparisonIds,...balkanComparisonIds];
export const keyYearReading:ReadingReference[]=[
 {chapter:206,pages:[1762,1764],note:'实读伊比利亚与巴尔干概括；1469婚姻、1474卡斯蒂利亚继位、1479阿拉贡继位和和约须分别核验。书中概括不替代本年地方程序。'},
 {chapter:212,pages:[1836,1836],note:'实读意大利战争1494起点及后来的帝选/宗教改革背景；1495进城、撤退、恢复与驻堡分开核对，不将查理五世或1519帝选提前。'},
];
const spatial=Object.fromEntries(medievalTransitionFrames.find(f=>f.year===1453)!.realms.map(r=>[r.id,r]));
const keySources=[...new Map([...Object.values(earlyModernSources),...Object.values(earlyModernExpansionSources),...Object.values(earlyModernBalkanSources),...Object.values(earlyModernKeySources)].map(source=>[source.url,source])).values()];
export const keyYearAt=(year:number)=>keyYearStates.find(s=>s.year===year);
export const keyYearFrames:PartitionFrame[]=keyYearStates.map(s=>{
 const realms:PartitionRealm[]=keyYearCores.map(c=>{
  const a=spatial[c.id],cell=s.realms[c.id];let color=a.color;
  if(['serbia-late','morea-late','albania-late','tarnovo-late','vidin-late'].includes(c.id))color=spatial.straits.color;
  if(c.id==='bosnia-late'||c.id==='south-italy'&&s.year===1495)color='#8b8072';
  if(c.id==='burgundy-duchy')color=spatial['west-francia'].color;
  if(c.id==='granada-late'&&s.year===1495)color=spatial['castile-crown'].color;
  return {id:c.id,name:c.id==='granada-late'&&s.year===1495?'格拉纳达：卡斯蒂利亚王冠下的地域':c.name,ruler:cell.ruler,status:cell.status,dates:s.moment,color,coords:a.coords,bounds:a.bounds,
   geography:c.geography,parts:cell.parts??c.parts,people:cell.people?.text??'君主、摄政、城市机构、驻军与其他居民身份不同；本地域当年完整居民构成仍待核。',language:cell.language?.text??'本年完整居民口语分布未核齐；地图颜色、君主家族和所链接文书的语言不作为全体居民母语。',
   places:c.cities.map(p=>[p.id,p.name+(keyYearComparisonIds.includes(p.id)?'：块外比较':'')] as [string,string])};
 });
 return {year:s.year as PartitionFrame['year'],title:`${s.year}年：${s.event}`,treaty:s.event,eventDate:s.moment,summary:s.summary,change:s.change,realms,reading:keyYearReading,
  note:'本年38处固定阅读核心按独立核对的政治矩阵填写，不能当作完整欧洲疆界。几何只定位同一地域；相同控制阶段不是每年新文书。城市、城堡、王号、摄政、宗主与实际治理分开；完整边界、其他地方权力与居民语言仍partial。',
  focusPlaces:s.focus.map(([placeId,label])=>({placeId,label})),
  sources:keySources,
  relationships:[
   {title:'伊比利亚：王位、和约与不同王冠',text:s.year===1479?'胡安二世去世后斐迪南才继承阿拉贡。伊莎贝拉已经是卡斯蒂利亚女王，但两个王冠各有制度；阿尔卡索瓦什和约与婚姻不是同一程序。':'卡斯蒂利亚/阿拉贡王冠同奉双王但制度仍分。葡萄牙本年末已换曼努埃尔，纳瓦拉仍有自己君主；1496葡萄牙驱逐敕令不能提前。',realmIds:['castile-crown','aragon-crown','portugal-late','navarre-late','granada-late']},
   {title:'意大利：城市、摄政与堡垒逐点看',text:s.year===1479?'米兰法定公爵、博娜监护和卢多维科的实际权势分别看；热那亚本年总督与较晚米兰领主权不同。罗马为块外教宗比较。':'查理八世入那不勒斯、福尔诺沃撤退与费兰迪诺恢复城镇是不同阶段；年底仍有法国占据的堡垒。佛罗伦萨共和政府、萨伏纳罗拉影响和比萨独立抗争也分开。',realmIds:['milan-late','genoa-late','florence-late','venice-late','south-italy','sicily','italy']},
   {title:'北方与中东欧：同君主不等于合一',text:s.year===1479?'丹挪同奉克里斯蒂安一世，瑞典由老斯滕摄政；哥本哈根大学本年开幕。奥洛穆茨安排允许两位国王共存名号，不把布拉格同时写成马加什实控。':'丹挪汉斯与瑞典老斯滕分别治理；波希米亚/匈牙利同君主，波兰/立陶宛反由不同兄弟统治。亚历山大与叶莲娜婚礼不是两国兼并。',realmIds:['denmark-late','norway-late','sweden-late','poland','lithuania','bohemia','hungary']},
   {title:'东方与巴尔干：公国、港堡与混合地域',text:s.year===1479?'诺夫哥罗德已过1478制度变化，特维尔尚未1485征服。斯库台本年协议交城、都拉斯仍威尼斯；摩尔达维亚两港尚未1484失守。':'莫斯科、特维尔领产和仍有地方制度的普斯科夫分层。瓦拉几亚拉杜继位、摩尔达维亚失去两港、亚伊采匈牙利/博博瓦茨奥斯曼分别看；帝国主权不推导居民语言。',realmIds:['moscow-rus','straits','serbia-late','bosnia-late','morea-late','albania-late','wallachia-late','moldavia-late','tarnovo-late','vidin-late']},
  ]};
});
