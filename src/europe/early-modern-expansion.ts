import cores from './early-modern-expansion-cores.json';
import states from './early-modern-expansion-states.json';
import {medievalTransitionFrames} from './medieval-transition';
import {earlyModernExpansionSources} from './early-modern-expansion-sources';
import type {PartitionRealm} from './frankish-partitions';
import type {ReadingReference} from './course-sources';
export type ExpansionSource=keyof typeof earlyModernExpansionSources;
export const expansionCoreIds=cores.map(c=>c.id);
export const expansionComparisonIds=['novgorod','tver','pskov'];
export const expansionReading:ReadingReference[]=[
 {chapter:212,pages:[1835,1836],note:'本批查看1835原图，题为1519—1555，另含1526领地标注、1556分家图例及1555殖民插图；不能倒填本阶段年末状态，也未照描边界。'},
 {chapter:214,pages:[1853,1854],note:'实读的是1625—1629丹麦参战及王号/公爵身份，作为后世比较；不充作1455—1517同期治理证据。'},
];
const spatial=Object.fromEntries(medievalTransitionFrames.find(f=>f.year===1453)!.realms.map(r=>[r.id,r]));
export const expansionState=(year:number)=>states.find(s=>s.year===year);
export function expansionCommunity(id:string,y:number):{people:string;language:string;peopleSources:ExpansionSource[];languageSources:ExpansionSource[]}{
 let people='君主、地方贵族、教士、城市团体、商旅和乡村居民有不同权利；本批没有本地域完整祖源与人口比例。';
 let language='同期原始文书、后世译本与居民口语分开；本批未完成全部居民语言分布，不由政治颜色推断母语。';
 let peopleSources:ExpansionSource[]=[],languageSources:ExpansionSource[]=[];
 if(id==='norway-late'){people='挪威保留王国与地方法律身份；卑尔根汉萨商人、王室人员、修院和本地市民有不同权利，1455暴力不等于汉萨吞并全城。';peopleSources=['emNorthChristianI','emNorthBergen'];language='克里斯蒂安一世时期王室书信逐步采用丹麦语，是官署书写层次，不表示挪威居民整体换口语。后续节点只回看这一文书变化，未作全期口语统计。';languageSources=['emNorthChristianI'];}
 if(id==='sweden-late'){people='在位国王、摄政、王国议会、市议会、教会及居民并非同一身份。斯图雷的摄政职衔不是国王，城市意见也不是全民普选。';peopleSources=['emNorthStenOld','emNorthStenYoung'];}
 if(id==='hungary'){people='1439年布达协议将市议员和法官权力在德意志与匈牙利市民团体之间分配，各有六名议员并轮任法官。这是既往市政规则的例证，不是本年人口各半或现代种族比例。';peopleSources=['emCentralBuda'];language='1439材料涉及不同市民团体与城市权利；本年乡村、各王冠地域和所有城市口语比例未核齐。';languageSources=['emCentralBuda'];}
 if(id==='bohemia'&&y>=1485){language=y>=1515?'摩拉维亚等级机构1480以后、波希米亚1500以后采用捷克语籍册/公文，是机构书写变化；贵族地产籍册不是现代人口普查，也不表示全体居民母语相同。':'摩拉维亚等级机构1480以后采用捷克语籍册，属王冠其他地域的比较；波希米亚1500以后变化尚未发生，不能提前作布拉格本年全城口语材料。';languageSources=['emCentralCzechWriting'];}
 if(id==='bohemia'&&y===1517){people='1517圣瓦茨拉夫协议调整城市、贵族的议会参与、法院和经济权利；少年国王的形式成年不等于实际独自治理，更不是全体居民取得现代平等。';peopleSources=['emCentralWenceslaus','emCentralLouis'];}
 if(id==='poland'&&y>=1492){people='1491克拉科夫印本是宗教书籍生产、印刷者与读者社群的具体痕迹；书籍所用语言不等于全城居民同一祖源。';peopleSources=['emCentralKrakow1491','emCentralBooks'];language='菲奥尔1491《八调经》保留克拉科夫印记，是教会斯拉夫语/西里尔文字印刷证据，不代表所有克拉科夫居民日常都用这种语言。';languageSources=['emCentralKrakow1491','emCentralBooks'];}
 if(id==='lithuania'&&y>=1469){people='1468法典的25条规范涉及财产、盗窃和领主司法，主要适用于奥克施泰提亚与黑鲁塞尼亚。条文区分法律身份，不能代替全大公国每个居民的实际生活记录。';peopleSources=['emCentralLaw1468'];language='现代立陶宛语百科页面不能当作1468法典原文语言；本批未据该页面推算历史口语或族群比例。';}
 if(id==='lithuania'&&y>=1515){language='1499为维尔纽斯教区编制的拉丁语礼仪书在格但斯克印刷，显示跨城教会书写网络；不是维尔纽斯已经在1499本地开设同一印刷所，也不是全城唯一口语。';languageSources=['emCentralBooks'];}
 if(id==='moscow-rus'&&y>=1477){people=y===1477?'费奥拉万蒂主持的圣母安息大教堂1475—1479正在建造，有受邀意大利工匠参与；这是具体人员与技艺交流，不是本城全部居民的人种标签。':'1475—1479圣母安息大教堂留下意大利大师与本地建造活动的痕迹；较晚本年不能据建筑推断同一批工匠仍然全在城中。';peopleSources=['emEastCathedral','emEastKremlinDates'];}
 if(id==='moscow-rus'&&y>=1515){people+='1497法典第57—59条分别涉及农民迁移、外国诉讼当事人与教会司法；规范和执行状况不同，不能据此宣称本年居民皆为同一种身份。';peopleSources.push('emEastSudebnik');language='1497古罗斯语法律文本现据刊本转录，网页不是原件；它可作既往法律书写例证，不能替代1515/1517口语调查，也不用于1492/1494。';languageSources=['emEastSudebnik'];}
 if(id==='straits'){people='1453加拉塔拉丁教会社群的特许体现征服后奥斯曼臣民身份；来源、宗教与法律隶属是不同维度。它是海峡城市一处社群的既往证据，不是埃迪尔内、布尔萨或全帝国的人口调查。';peopleSources=['emEastGalata','emEastMehmed'];language='加拉塔特许有希腊语及奥斯曼土耳其语传本，草稿、加注与传抄关系仍有争论；不把所有传本都称为1453原件，也不据此画全城语言界线。';languageSources=['emEastGalata'];}
 return {people,language,peopleSources,languageSources};
}
export function earlyModernExpansionRealms(year:number,moment:string):PartitionRealm[]{
 const s=expansionState(year);if(!s)return [];
 const cells=s.realms as Record<string,{ruler:string;status:string}>;
 return cores.map(c=>{
  const anchor=spatial[c.id],cell=cells[c.id],community=expansionCommunity(c.id,year);
  return {id:c.id,name:c.name,ruler:cell.ruler,status:cell.status,dates:moment,color:anchor.color,coords:anchor.coords,bounds:anchor.bounds,
   geography:c.geography,parts:c.parts,people:community.people,language:community.language,
   places:c.cities.map(p=>[p.id,expansionComparisonIds.includes(p.id)?`${p.name}：块外对照`:p.name] as [string,string])};
 });
}
