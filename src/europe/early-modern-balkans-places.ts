import cores from './early-modern-balkans-cores.json';
import states from './early-modern-balkans-states.json';
import {balkanCommunity,balkanComparisonIds,balkanReading} from './early-modern-balkans';
import type {HistoricalDetail,HistoricalFact,HistorySource} from './history-details';
const fact=(text:string,...sources:HistorySource[]):HistoricalFact=>({text,sources:[...new Set(sources)]});
const su=(y:number)=>y<1481?'穆罕默德二世':y<1512?'巴耶济德二世':'塞利姆一世';
const hungary=(y:number)=>y===1455?'拉斯洛五世':y<1490?'马加什一世':y<1516?'乌拉斯洛二世':'拉约什二世';
function cityPolity(id:string,y:number,fallback:HistoricalFact):HistoricalFact{
 if(id==='smederevo')return fact(y===1455?'久拉吉·布兰科维奇的塞尔维亚专制公领残存中心；1459奥斯曼攻占尚未发生，公领南部城市不全与本城同属。':`奥斯曼苏丹${su(y)}治下；博物馆明确列1459—1683奥斯曼阶段，不能将1455尚存公领直接延续到本年。`,'emBalkanBrankovic','emBalkanSmederevo');
 if(id==='krusevac')return fact(`奥斯曼苏丹${su(y)}治下；研究将永久征服置于1454—1455战后。并非1455仍和北方斯梅代雷沃同属布兰科维奇公领；本条没有逐年守将名单。`,'emBalkanKrusevac');
 if(id==='belgrade')return fact(`匈牙利王国边防城市，本年国王为${hungary(y)}；1456防守成功与1521奥斯曼最终攻占分开。${y===1455?'1456围城尚未发生。':'1456不是已被奥斯曼吞并的日期。'}链接到塞尔维亚地域用于比较，不表示同属该地域当时的控制者。`,'emBalkanBelgrade','emBalkanSmederevo','emCentralHungary','emCentralLadislaus','emCentral1490','emCentralLouis');
 if(id==='bobovac')return fact(y===1455?'波斯尼亚国王斯捷潘·托马什的王城与王室墓葬地点，1463奥斯曼征服尚未发生。':y===1461?'波斯尼亚新王斯捷潘·托马舍维奇的王城；1462承认匈牙利最高权不能提前到本年。':`奥斯曼苏丹${su(y)}治下，1463年5月已失守；1503、1519和约也列其为苏丹城市。北面亚伊采另为匈牙利边防据点，不因同一波斯尼亚地域包络而同属。`,'emBalkanThomas','emBalkanStephen','emBalkanBobovac');
 if(id==='jajce')return fact(y===1455?'波斯尼亚王国，斯捷潘·托马什在位；匈牙利1463夺回边堡的阶段尚未出现。':y===1461?'波斯尼亚国王斯捷潘·托马舍维奇在位；1463奥斯曼进攻及匈牙利反攻均在后来。':`匈牙利边防体系，本年国王${hungary(y)}；1463年底马加什夺回后，匈牙利阶段延至本阶段以后。博博瓦茨此时奥斯曼控制；尼古拉的名义波斯尼亚王号不代替这两城的实际归属。`,'emBalkanThomas','emBalkanStephen','emBalkanJajce','emBalkanJajceSite','emCentralHungary','emCentralLouis');
 if(id==='mystras')return fact(y===1455?'德米特里奥斯·巴列奥略掌握的摩里亚地方中心；托马斯另有辖地，不是1453以后仍在此延续的君士坦丁堡皇帝朝廷。':`奥斯曼苏丹${su(y)}治下；米斯特拉1460年投降，与科林斯1458和威尼斯海港1500的终点不同。1461半岛还有别处抵抗，不据本城失守断言所有堡垒同日结束。`,'emBalkanIOS','emBalkanMistra','emBalkanSalmenikon');
 if(id==='acorinth')return fact(y===1455?'巴列奥略家族摩里亚统治范围内的科林斯卫城；1458奥斯曼取得尚未发生，具体守将本批未核齐。':`奥斯曼苏丹${su(y)}治下，科林斯卫城1458已被取得；不是等到米斯特拉1460失守才改变，也不因中央色块链接而混作同一城。`,'emBalkanCorinth','emBalkanIOS');
 if(id==='methoni')return fact(y<1500?'威尼斯共和国的莫东港堡；米斯特拉1460归奥斯曼并不使本港同时改属，1500征服尚未发生。':`奥斯曼苏丹${su(y)}治下；莫东1500失守，不能继续把1209—1500威尼斯阶段原样填入本年。`,'southMethoni');
 if(id==='kruja')return fact(y<1466?'斯坎德培的地方反奥斯曼领地核心，同时存在1451以后那不勒斯宗主/驻堡关系；不将地方领地、王冠附庸与每任堡长合为一项。':y<1478?'威尼斯共和国掌握克鲁亚堡：1466从那不勒斯手中取得；斯坎德培1468去世与接堡不是同一年。1477围攻压力不能提前改写为1478投降之后。':`奥斯曼苏丹${su(y)}治下；克鲁亚1478失守，沿海斯库台1479、都拉斯1501才分别变化。`,'emBalkanIOS','emBalkanKruja','emBalkanMeksi');
 if(['durres','shkoder','lezhe'].includes(id)){
  const end={durres:1501,shkoder:1479,lezhe:1478}[id as 'durres'|'shkoder'|'lezhe'];
  return fact(y<end?`威尼斯共和国掌握的沿海城市；本城终点为${end}年，不能与克鲁亚或其他港口同步改属。${id==='shkoder'?'1478围城与1479年1月协议移交分开。':id==='lezhe'?'这里是莱什城；莱什岛1506是另一个地理对象。':'都拉斯不是斯坎德培领地的统一海港。'}`:`奥斯曼苏丹${su(y)}治下；本城${end}年后已改变归属。${id==='lezhe'?'莱什城1478与莱什岛1506的终点分开。':''}`,'emBalkanMeksi','emBalkanCoasts');
 }
 if(id==='cetatea-alba')return y>=1485?fact(`奥斯曼苏丹${su(y)}治下的白堡港堡；1484年8月失守，早于本年。苏恰瓦公国核心仍有地方王公，港堡征服不是摩尔达维亚全境兼并。`,'emBalkanPrinceps'):fact(y===1455?'摩尔达维亚彼得鲁·阿龙一方：1455年6月7日文书见证名单包括白堡地方官斯坦丘尔；这不等于已核出全城驻军名单。':'摩尔达维亚斯特凡三世治理阶段的白堡；没有本年逐日守军名单，1484奥斯曼攻占尚未发生。','emBalkanAron','riverWhiteTown','emBalkanPrinceps');
 if(id==='chilia')return y<1465?fact('本年港堡驻军、民政和宗主分工待核；不能把1453匈牙利驻军与瓦拉几亚税关方案直接延用，也不能提前写成斯特凡1465取得之后。','riverChiliaReview','riverChiliaHunyadi'):y<1484?fact('斯特凡三世1465取得后的摩尔达维亚港堡阶段；1479新堡和1484失守是不同事件。地理代表点只定位河段，不声称确切古堡就是今天某一座旧城。','riverBlackSeaCities','emBalkanPrinceps'):fact(`奥斯曼苏丹${su(y)}治下的河口港堡，1484年7月失守，先于白堡8月；不能因为和苏恰瓦链接就恢复为公国港口。`,'emBalkanPrinceps');
 return fallback;
}
const near:Record<string,string[]>={
 'serbia-late':['smederevo','krusevac','belgrade'], 'bosnia-late':['bobovac','jajce','smederevo'],
 'morea-late':['mystras','acorinth','methoni'], 'albania-late':['kruja','durres','shkoder','lezhe'],
 'wallachia-late':['curtea-de-arges','targoviste','suceava'], 'moldavia-late':['suceava','cetatea-alba','chilia','targoviste'],
 'tarnovo-late':['tarnovo','vidin','smederevo'], 'vidin-late':['vidin','tarnovo','belgrade'],
};
export const earlyModernBalkanDetails:HistoricalDetail[]=states.flatMap(s=>cores.flatMap(c=>c.cities.map(city=>{
 const y=s.year,cell=(s.realms as Record<string,{ruler:string;status:string}>)[c.id],community=balkanCommunity(c.id,y);
 const polity=cityPolity(city.id,y,fact(cell.ruler+'。'+cell.status,...c.sources as HistorySource[]));
 let people=fact(community.people,...community.sources as HistorySource[]),language=fact(community.language,...community.sources as HistorySource[]);
 if(['bobovac','jajce'].includes(city.id)){
  people=fact(city.id==='bobovac'?'王室墓葬与进口石材显示王权、礼仪和工艺联系；托马什1443—1461的墓板是有年代的物证，不代表本年全部居民仍是同一政治身份。':'王室、匈牙利边防军政人员、宗教团体及居民分别理解；城堡建筑分期不是本年全城人口调查。',city.id==='bobovac'?'emBalkanThomas':'emBalkanJajceSite');
  language=fact('本城同期居民口语和书写材料仍待逐项整理；王室家族、宗教墓葬或军政归属不直接提供族群比例。');
 }
 if(city.id==='methoni'){
  people=fact(y<1500?'威尼斯港务官、守军、商人与本地居民并非同一种身份；官员纹章不能代替全城居民记录。':'1500征服后的奥斯曼统治已核；1497—1499威尼斯海防官纹章是较早制度的物证，不能继续当作本年在任官员。','southMethoni','southArms');
  language=fact(y<1500?'本年港城各社群口语资料未核齐；1497—1499与1406—1407纹章不能整组倒填为本年文字证据。':'1497—1499纹章与1406—1407纹章同组保存，必须拆年代；较早威尼斯官署文字不能充当本年全城口语。','southArms');
 }
 if(['durres','shkoder','lezhe'].includes(city.id)){
  language=fact('1462马特教会会议文书是地区性比较，不是在本城做的人口普查；本城各年居民语言仍待独立材料。','emBalkanFormula');
  people=city.id==='shkoder'&&y>=1485?fact('1479之后教堂改为清真寺是建筑与宗教制度变化；不能据此断言所有居民同年改宗、迁走或更换母语。','emBalkanMeksi'):fact('威尼斯官员、城市商旅、教会与本地居民、后来的奥斯曼臣民身份分开；各城的交接年份也不相同。','emBalkanCoasts');
 }
 if(['curtea-de-arges','targoviste'].includes(city.id)){
  if(y===1461)language=fact('弗拉德三世1456—1462之间12月8日购钢书信保存斯拉夫语转写与英文释义；定年为区间，不伪称是1461确日原件，更不是全城口语调查。','emBalkanVladLetter');
  if(y>=1469){people=fact('1462—1463拉杜文书涉及在布拉索夫的瓦拉几亚贵族、家属与财产，1464—1470文书涉及商人、债务与臣民财产；这是较早跨境个案，不是本年全体居民统计。','emBalkanRaduDeed','emBalkanRaduTrade');language=fact('所引1462—1463及1464—1470间文书的原件语言为斯拉夫语；档案摘要和现代翻译的语言另算，不据此判全部居民母语。','emBalkanRaduDeed','emBalkanRaduTrade');}
  if(y>=1515){language=fact('尼亚戈耶名下斯拉夫文《训诫》属于精英书写与教育传统，具体形成/传抄和居民口语分开；不能由君主文书推断人人说斯拉夫语。','emBalkanNeagoe');}
  if(city.id==='curtea-de-arges'&&y===1517)people=fact('本年完成的修道院教堂体现王公、教会与工匠的关系；建筑完成不表示全公国居民都有相同法律身份。','emBalkanNeagoe');
 }
 if(city.id==='suceava'&&y===1517)people=fact('王公未成年，贵族议政会处理国务，苏恰瓦地方官卢卡·阿尔布雷居前列；官职、贵族家族与全体居民不可混同。','emBalkanStefanita');
 if(['cetatea-alba','chilia'].includes(city.id)){
  people=fact(y>=1485?'1484征服后另颁港口关税、渔业规范，涉及不同商业和税役身份；法令不是本年所有居民执行状况的普查。':'港堡地方官、驻军、税关与商人属于不同治理和法律层次；本年全部居民情况没有独立文书补齐。',...(y>=1485?['emBalkanPrinceps'] as HistorySource[]:[]));
  language=fact('港口异名显示不同文献传统，不直接证明本年各族居民的比例；未把1360公证书或后世旅行记搬成本年语言调查。');
 }
 if(['smederevo','krusevac','belgrade'].includes(city.id))language=fact('本城本年的居民口语与书写分布仍待核；克鲁舍瓦茨研究主要采用1516以后税册，不据较晚登记制造1455全城语言比例。','emBalkanKrusevac');
 return {id:`${city.id}-early-modern-balkan-${y}`,placeId:city.id,title:city.name,displayName:city.displayName,from:y,to:y,focusYear:y,period:`${y}年年末；治理分期与证据年代分别显示`,kind:'历史城市',polity,
  territory:fact(city.location+(balkanComparisonIds.includes(city.id)?'本城在所链接地域的固定着色核心之外，作为比较点；链接不决定本年政治归属。':'')+'阅读核心不是年度实控疆界，城市代表点也不是完整城墙。'),
  people,language,nameNote:fact('异名用于古今检索对照；现代地名、国家及地理区域名不回填历史国界或全体居民身份。'),related:near[c.id].filter(i=>i!==city.id),reading:balkanReading,
  readingNote:'课程1764是宽泛征服概括。所选年末按独立材料的分期与交接事件填写；相同控制者不表示每年都有新的驻军清单、税册或疆界调查。'} as HistoricalDetail;
})));
// Local evidence moments only: these do not invent synchronized Europe-wide frames.
const moments:[string,number,string,string,HistorySource[]][]=[
 ['belgrade',1456,'贝尔格莱德围城：防守成功','7月21—22日防守成功，匈雅提等守方抵御穆罕默德二世；本年不是奥斯曼取得城市。1521才有后来终点。',['emBalkanBelgrade','emBalkanBrankovic']],
 ['mystras',1460,'米斯特拉：地方政权投降','米斯特拉5月投降，结束这里的巴列奥略地方治理；科林斯1458、威尼斯海港及1461别处抵抗另看。',['emBalkanIOS','emBalkanMistra']],
 ['bobovac',1463,'博博瓦茨：奥斯曼攻占','本年5月奥斯曼攻占王城；来源有20/21日差异，本图只取月份。亚伊采年底匈牙利夺回不使本城同时复归。',['emBalkanBobovac','emBalkanStephen']],
 ['jajce',1463,'亚伊采：年内两次易手','奥斯曼进攻之后，马加什于秋冬夺回亚伊采并建立匈牙利边防组织。这里按年底结果；不能从博博瓦茨的归属涂满波斯尼亚。',['emBalkanJajce','emBalkanJajceSite']],
 ['kruja',1478,'克鲁亚：威尼斯堡失守','克鲁亚堡本年失守归奥斯曼；莱什城也在1478变化，斯库台1479、都拉斯1501分别看。',['emBalkanMeksi','emBalkanKruja']],
 ['shkoder',1479,'斯库台：协议移交','1478围城和1479年1月协议移交是两个阶段；本年进入奥斯曼统治，不能把1477预先改为交城之后。',['emBalkanCoasts','emBalkanMeksi']],
 ['methoni',1500,'莫东：威尼斯港堡终点','本年莫东落入奥斯曼；米斯特拉1460早已改变，两地终点相隔40年。未复原精确海军航路或攻城路线。',['southMethoni']],
 ['durres',1501,'都拉斯：沿海城市交接','本年都拉斯归奥斯曼；不同研究对具体日数有差异，本卡只取年份，不与1478/1479其他城同步。',['emBalkanMeksi','emBalkanCoasts']],
];
export const earlyModernBalkanMoments:HistoricalDetail[]=moments.map(([id,y,title,text,keys])=>{
 const c=cores.flatMap(c=>c.cities).find(c=>c.id===id)!;
 return {id:`${id}-balkan-moment-${y}`,placeId:id,title,displayName:c.displayName,from:y,to:y,focusYear:y,period:`${y}年地点事件；并非全欧洲同步疆界`,kind:'事件地点',polity:fact(text,...keys),territory:fact(c.location+'此点仅标事件所在城市或堡垒，不虚构经过路线。'),people:fact('本事件的交战、移交与居民构成分开；尚无全体人口或祖源统计。'),language:fact('事件本身不提供完整语言分布。'),nameNote:fact('沿用同一古今地点，地图代表点不是精确战线。'),related:(near[cores.find(c=>c.cities.some(p=>p.id===id))!.id]??[]).filter(p=>p!==id),reading:balkanReading,readingNote:'具体地方事件另据所列独立来源；课程宽泛概括不用于生成这一年全欧洲控制面。'};
});
