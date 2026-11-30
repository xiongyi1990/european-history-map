import data from './early-reformation-states.json';
import {keyYearCores,keyYearComparisonIds} from './early-modern-key-years';
import type {KeyState} from './early-modern-key-years';
import {medievalTransitionFrames} from './medieval-transition';
import {earlyModernSources} from './early-modern-sources';
import {earlyModernExpansionSources} from './early-modern-expansion-sources';
import {earlyModernBalkanSources} from './early-modern-balkans-sources';
import {earlyModernKeySources} from './early-modern-key-sources';
import {reformationSources} from './early-reformation-sources';
import type {PartitionFrame,PartitionRealm} from './frankish-partitions';
import type {ReadingReference} from './course-sources';
export const reformationStates=data as KeyState[];
export const reformationCores=keyYearCores;
export const reformationReading:ReadingReference[]=[
 {chapter:209,pages:[1811,1811],note:'实读维滕贝格与路德线索；1512/1516未出现1517书信，不画已建立的新教国家。'},
 {chapter:209,pages:[1815,1815],note:'实读1519帝选与印刷背景，选举、1520王冠与1530帝冠另据文书目录。'},
 {chapter:212,pages:[1835,1836],note:'本批实际查看1835课程地图图像：总题1519—1555，另有1526、1556与1555插图；不是1519单年图。1836意大利战争线索另核，不照描课程边界。'},
];
const spatial=Object.fromEntries(medievalTransitionFrames.find(f=>f.year===1453)!.realms.map(r=>[r.id,r]));
const sources=[...new Map([...Object.values(earlyModernSources),...Object.values(earlyModernExpansionSources),...Object.values(earlyModernBalkanSources),...Object.values(earlyModernKeySources),...Object.values(reformationSources)].map(s=>[s.url,s])).values()];
export const reformationAt=(year:number)=>reformationStates.find(s=>s.year===year);
export const reformationFrames:PartitionFrame[]=reformationStates.map(s=>({
 year:s.year as PartitionFrame['year'],title:`${s.year}年：${s.event}`,treaty:s.event,eventDate:s.moment,summary:s.summary,change:s.change,reading:reformationReading,sources,
 note:'三年各自核对的38处固定阅读核心。色块帮助找地域，不等于帝国全境、年度前线或居民分布；城堡、城区、共主、摄政与宗主分开。阿勒颇、大马士革、开罗为块外比较，尚未补完整叙利亚/埃及疆界。',
 focusPlaces:s.focus.map(([placeId,label])=>({placeId,label})),
 realms:reformationCores.map(c=>{
  const a=spatial[c.id],cell=s.realms[c.id];let color=a.color;
  if(['serbia-late','morea-late','albania-late','tarnovo-late','vidin-late'].includes(c.id))color=spatial.straits.color;
  if(c.id==='bosnia-late'||s.year===1512&&['genoa-late','milan-late'].includes(c.id))color='#8b8072';
  if(c.id==='burgundy-duchy'||s.year!==1512&&['genoa-late','milan-late'].includes(c.id))color=spatial['west-francia'].color;
  if(c.id==='granada-late')color=spatial['castile-crown'].color;
  return {id:c.id,name:c.id==='granada-late'?'格拉纳达：卡斯蒂利亚王冠下的地域':c.name,ruler:cell.ruler,status:cell.status,dates:s.moment,color,coords:a.coords,bounds:a.bounds,geography:c.geography,parts:cell.parts??c.parts,
   people:cell.people?.text??'君主、城市机构、教会、商人、驻军和城乡居民各有身份。本年本地域完整居民构成仍未核齐。',language:cell.language?.text??'具体文书和教育语言不等于全体居民口语；本年完整语言分布尚待核验。',
   places:c.cities.map(p=>[p.id,p.name+(keyYearComparisonIds.includes(p.id)?'：块外比较':'')] as [string,string])} as PartitionRealm;
 }),
 relationships:[
  {title:'先分清王号、代理与帝选',text:s.year===1512?'查理仍是低地幼主，由玛格丽特代理；卡斯蒂利亚为胡安娜女王、斐迪南摄政，阿拉贡仍斐迪南。帝国皇帝仍马克西米连。':s.year===1516?'胡安娜与查理共同王号，卡斯蒂利亚的西斯内罗斯摄政不等于阿拉贡制度。查理尚未赴西班牙完成1518/1519各地宣誓；皇帝仍马克西米连。':'查理6月在法兰克福当选；1520亚琛王冠和1530博洛尼亚帝冠不是1519已完成。低地、各伊比利亚王冠和帝国诸侯并非一块统一直属帝国。',realmIds:['east-francia','castile-crown','aragon-crown','flanders','brabant-late','holland-late','hainaut-late']},
  {title:'意大利看城区与堡垒',text:s.year===1512?'拉文纳法军获胜与随后撤离米兰是不同阶段；年末米兰斯福尔扎复归仍有法国堡垒，热那亚总督与法国灯塔堡也须分开。':s.year===1516?'法国已在1515后控制米兰，热那亚为法国领主下地方总督；佛罗伦萨美第奇实际主导仍不等于1532后公爵制度。':'米兰和热那亚仍在法国王权层次下；佛罗伦萨本年洛伦佐二世去世后改由朱利奥枢机主导。查理帝选不自动把这些城市改画成其实控。',realmIds:['milan-late','genoa-late','florence-late','venice-late','south-italy','sicily','italy']},
  {title:'北欧与中东欧不是一个国家',text:s.year===1512?'丹挪国王汉斯仍在位，瑞典年末由小斯滕摄政；波希米亚与匈牙利同奉弗拉迪斯拉夫，波兰/立陶宛同奉齐格蒙特，但各保制度。':'丹挪克里斯蒂安二世与瑞典小斯滕摄政并立，1520瑞典王位尚未发生。波希米亚/匈牙利幼王路易二世在位，等级参与治理，1515婚约不产生哈布斯堡直接摄政。',realmIds:['denmark-late','norway-late','sweden-late','poland','lithuania','bohemia','hungary']},
  {title:'奥斯曼扩张、港堡与公国分层',text:s.year===1512?'塞利姆年内继位；贝尔格莱德与亚伊采仍匈牙利，瓦拉几亚/摩尔达维亚王公和黑海两港不同层。叙利亚和开罗仍马穆鲁克。':s.year===1516?'达比克战后阿勒颇、大马士革已属塞利姆；开罗年末仍为图曼贝伊二世的马穆鲁克都城，1517埃及征服不能提前。':'阿勒颇、大马士革与开罗均在奥斯曼阶段；摩尔达维亚幼主和贵族会议仍不同于奥斯曼直辖两港。贝尔格莱德直到1521才失守。',realmIds:['straits','serbia-late','bosnia-late','wallachia-late','moldavia-late','tarnovo-late','vidin-late']},
 ],
}));
