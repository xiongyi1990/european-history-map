import {earlyModernBalkanRealms,balkanReading} from './early-modern-balkans';
import {earlyModernBalkanSources} from './early-modern-balkans-sources';
import {earlyModernExpansionRealms,expansionReading} from './early-modern-expansion';
import {earlyModernExpansionSources} from './early-modern-expansion-sources';
import cores from './early-modern-cores.json';
import states from './early-modern-states.json';
import {medievalTransitionFrames} from './medieval-transition';
import {earlyModernSources} from './early-modern-sources';
import type {PartitionFrame,PartitionRealm} from './frankish-partitions';
import type {ReadingReference} from './course-sources';
export type EarlyModernSource=keyof typeof earlyModernSources;
export const earlyModernYears=states.map(s=>s.year);
export const earlyModernReading:ReadingReference[]=[
 {chapter:209,pages:[1811,1811],note:'实读此页的维滕贝格与1517线索；钉门叙事另以博物馆研究保留争论。'},
 {chapter:209,pages:[1815,1815],note:'印刷与1519帝选是阅读背景，不将后来的皇帝头衔提前到1517。'},
 {chapter:212,pages:[1835,1836],note:'前批只提取1835图题，本批已查看原图：1519—1555总题还含1526、1556及1555分期，不能当1517单年疆界；1836战争与帝选另据独立材料，未照描边界。'},
];
const spatial=Object.fromEntries(medievalTransitionFrames.find(f=>f.year===1453)!.realms.map(r=>[r.id,r]));
/** Only spatial anchors are reused. Every political cell comes from the explicit dated matrix. */
export function earlyModernState(year:number){return states.find(s=>s.year===year);}
export function earlyModernCommunity(id:string,y:number):{people:string;language:string;peopleSources:EarlyModernSource[];languageSources:EarlyModernSource[]}{
 let people='本块记录统治者、贵族、教士、城市机构、商人与城乡居民的不同身份；本批次没有本地域完整居民构成及比例。';
 let language='本年居民口语分布未核齐；君主家族、王冠名称和地图颜色不作为母语或祖源判断。';
 let ps:EarlyModernSource[]=[],ls:EarlyModernSource[]=[];
 if(['flanders','brabant-late','holland-late','hainaut-late'].includes(id)){
  people='领主、各省等级代表、贵族与城市团体有不同权利；同奉勃艮第或哈布斯堡君主不构成一种统一居民身份。';ps=['emHolland'];
  language='低地存在荷兰语与法语书写和不同省份制度；这里没有画一条全体居民都遵从的语言界线。';ls=['emHolland'];
  if(y>=1477){people+='1477特权要求征税、战争等事项征求地方同意，不等于所有居民都有相同参政权。';ps.push('emPrivilege');}
  if(id==='holland-late'&&y>=1477){language='1477年3月14日荷兰/泽兰特权要求行政采用荷兰语而非原先的法语，保留海牙地方机关。这是行政文书规定，不是全体居民的口语普查。';ls=['emPrivilege'];}
 }
 if(id==='florence-late'){
  people=y>=1494?'大议会的公民资格依据本人或父系祖先既往参政记录；共和国并非全体居民普选，美第奇影响也不等于人人都是家族成员。':'共和国公职、参政家族及其他居民身份不同；美第奇通过网络形成优势，不是全体居民组成一个王朝族群。';ps=['emFlorence','emCosimo'];
 }
 if(id==='granada-late'){
  people=y<1461?'尚未把1461较晚铺面文书倒填成本年的居民实录；纳斯里德王朝名称不能充当全城人口标签。':y<1492?'1461城市文书记录染匠集市铺面买卖、点心业主Faraŷ b. Sālim与买方Muʾmina，体现商业、财产和女性权利，是具体个案而非居民统计。':'1492政权变化不表示城市居民整体更换祖源；此前1461铺面文书可见城市商业与财产关系。后续改宗及不同社群处境尚需细化。';if(y>=1461){ps=['emGranadaDeeds'];language='1461原件是阿拉伯文，所链接为现代西班牙语译本；译文语言不冒充当年的口语，单份契约也不能统计全城语言比例。';ls=['emGranadaDeeds'];}
 }
 if(id==='castile-crown'&&y>=1492){people='1492年3月31日敕令针对犹太教社群，引发改宗、迁离等不同处境；命令不是每名居民已离开的记录，也不是一种人种消失。';ps=['emExpulsion'];}
 if(id==='aragon-crown'&&y>=1492){people='赫罗纳1492年4月20日议事簿收到驱逐通知，要求不改宗者限期离开；它说明具体社群的法律处境，不证明王冠居民都属于单一族群。';ps=['emGirona'];}
 if(id==='portugal-late'&&y>=1515){people='葡萄牙1496年12月5日另有驱逐犹太人与穆斯林敕令原件目录；不把1492西班牙法律直接搬来，也不据目录虚填受影响人数。';ps=['emPortugalDecree'];}
 if(id==='navarre-late'&&y>=1515){people='1513年总督宣誓维护王国fueros、代表宣誓效忠；征服与1515王冠归属改变，不使居民的地方法律身份整体消失。';ps=['emNavarre'];language='本批次尚无可用于画巴斯克语与罗曼语居民界线的同期证据；Pamplona/Iruña是地名对照，不是人口比例。';}
 if(id==='genoa-late'&&y===1517){people='1517奥塔维亚诺因热那亚商人未获法国公民权、影响贸易而拒绝财政援助；法国领主权没有使商人自动拥有法国臣民/公民待遇。';ps=['emGenoaOttaviano'];}
 return {people,language,peopleSources:ps,languageSources:ls};
}
export const earlyModernFrames:PartitionFrame[]=states.map(s=>{
 const y=s.year;
 const cells=s.realms as Record<string,{ruler:string;status:string}>;
 const realms:PartitionRealm[]=cores.map(c=>{
  const anchor=spatial[c.id],cell=cells[c.id],community=earlyModernCommunity(c.id,y);
  let color=anchor.color;
  if(c.id==='burgundy-duchy'&&y>=1477||['milan-late','genoa-late'].includes(c.id)&&y>=1515)color=spatial['west-francia'].color;
  if(c.id==='granada-late'&&y>=1492||c.id==='navarre-late'&&y>=1515)color=spatial['castile-crown'].color;
  return {id:c.id,name:c.id==='granada-late'?(y<1492?'纳斯里德格拉纳达：竞争与地域':'格拉纳达：卡斯蒂利亚王冠下的地域'):c.name,
   ruler:cell.ruler,status:cell.status,dates:s.moment,color,coords:anchor.coords,bounds:anchor.bounds,
   geography:c.geography,parts:c.parts,people:community.people,language:community.language,
   places:c.cities.map(p=>[p.id,p.id==='wittenberg'?'维滕贝格：块外萨克森比较':p.name] as [string,string])};
 });
 realms.push(...earlyModernExpansionRealms(y,s.moment),...earlyModernBalkanRealms(y,s.moment));
 return {year:y as PartitionFrame['year'],title:`${y}年：${s.event}`,treaty:s.event,eventDate:s.moment,summary:s.summary,change:s.change,realms,reading:[...earlyModernReading,...expansionReading,...balkanReading],
  note:'本阶段展开西欧、低地、伊比利亚、意大利及新增北欧/中东欧/莫斯科/奥斯曼海峡及巴尔干8处地域共38处固定阅读核心，不能当作完整欧洲疆界。包络只作地理定位，政治状态逐节点独立填写；颜色联系不表示不同王冠合并。波斯尼亚分层、摩里亚内陆与威尼斯海港、瓦拉几亚/摩尔达维亚公国与河口港堡分别看。其他巴尔干地域、完整北方与海外属地、年度驻军和语言分布仍待补齐。',
  focusPlaces:[...({1455:[['smederevo','斯梅代雷沃：公领与南方奥斯曼城'],['mystras','米斯特拉：1453以后仍存']],1461:[['bobovac','博博瓦茨：本年新王'],['kruja','克鲁亚：领主与那不勒斯驻堡']],1469:[['jajce','亚伊采：匈牙利边防'],['methoni','莫东：威尼斯港堡']],1477:[['kruja','克鲁亚：1478失守尚未发生'],['targoviste','特尔戈维什泰：11月换位']],1485:[['cetatea-alba','白堡：1484失守之后'],['suceava','苏恰瓦：臣服礼不等于兼并']],1492:[['jajce','亚伊采：与博博瓦茨归属不同'],['shkoder','斯库台：1479交城之后']],1494:[['methoni','莫东：1500终点尚未到来'],['durres','都拉斯：威尼斯海港']],1515:[['durres','都拉斯：1501以后奥斯曼'],['curtea-de-arges','阿尔杰什：1517建成尚在后来']],1517:[['suceava','苏恰瓦：幼主与贵族议政会'],['tarnovo','特尔诺沃：1516税册与本年']] } as Record<number,string[][]>)[y].map(([placeId,label])=>({placeId,label})),...s.focus.map(([placeId,label])=>({placeId,label})),...({
 1455:[['bergen','卑尔根：1455港城暴力'],['prague','布拉格：与匈牙利同人异名']],
 1461:[['stockholm','斯德哥尔摩：三王国同君主'],['moscow','莫斯科：瓦西里二世仍在位']],
 1469:[['vilnius','维尔纽斯：1468司法规范'],['prague','布拉格：竞争王号与实控']],
 1477:[['uppsala','乌普萨拉：1477开课'],['novgorod','诺夫哥罗德：1478归并尚未完成']],
 1485:[['tver','特维尔：莫斯科控制与地方层次'],['stockholm','斯德哥尔摩：老斯滕摄政']],
 1492:[['krakow','克拉科夫：约翰一世继位'],['vilnius','维尔纽斯：另一位继承者亚历山大']],
 1494:[['prague','布拉格：与布达同一国王'],['buda','布达：同人兼两个王冠']],
 1515:[['buda','布达：婚约不等于并吞'],['copenhagen','哥本哈根：丹挪国王与印刷证据']],
 1517:[['stockholm','斯德哥尔摩：11月城市议事簿'],['byzantium','君士坦丁堡：塞利姆与块外埃及']]
 } as Record<number,string[][]>)[y].map(([placeId,label])=>({placeId,label}))],sources:[...Object.values(earlyModernSources),...Object.values(earlyModernExpansionSources),...Object.values(earlyModernBalkanSources)],relationships:[
   {title:'巴尔干：找两城，才能读懂同一地域',text:'斯梅代雷沃与克鲁舍瓦茨1455并不同属；1463以后的博博瓦茨归奥斯曼、亚伊采归匈牙利。灰褐色表示混合阅读地域，不是同一政治实体的实控疆界。',realmIds:['serbia-late','bosnia-late','tarnovo-late','vidin-late']},
   {title:'内陆公国、港堡与宗主关系分别看',text:'米斯特拉1460终点与莫东1500相隔40年。克鲁亚、莱什、斯库台、都拉斯分别交接；摩尔达维亚失去两港仍保地方王公，纳贡或臣服礼不是全境兼并。',realmIds:['morea-late','albania-late','wallachia-late','moldavia-late']},
   {title:'北方三王国：国王与摄政不是同一层',text:'先从哥本哈根跨海找奥斯陆，再找斯德哥尔摩与乌普萨拉。1461三国同君主，1469瑞典卡尔复位，斯图雷两代摄政又与丹挪国王不同；斯堪尼亚、芬兰与海外岛屿还各有制度和边界。',realmIds:['denmark-late','norway-late','sweden-late']},
   {title:'中东欧四王冠：同人异名与分开继位',text:'克拉科夫与维尔纽斯、布拉格与布达分别定位。1492波兰/立陶宛由不同兄弟继位，波希米亚/匈牙利反由同一人兼王；1515婚约不使哈布斯堡立即吞并两个王国。',realmIds:['poland','lithuania','bohemia','hungary']},
   {title:'东部扩张：海峡核心与块外城市',text:'莫斯科西北的诺夫哥罗德1478、特维尔1485、普斯科夫1510分别变化；这些点不因链接就已属莫斯科。君士坦丁堡、埃迪尔内和布尔萨在海峡两侧，1517新增埃及范围没有被这块海峡包络覆盖。',realmIds:['moscow-rus','straits']},

   {title:'先认三条线：海峡、比利牛斯、阿尔卑斯',text:'从伦敦跨海峡找巴黎，再向南找比利牛斯两侧的伊比利亚王冠；向东越阿尔卑斯进入米兰。分别点击城市看年末治理，而不是只记一整块颜色。',realmIds:['england','west-francia','castile-crown','aragon-crown','milan-late']},
   {title:'勃艮第遗产：第戎与四处低地',text:y<1477?'同一个公爵可以兼有多个伯国和公国头衔；第戎与低地不是由虚构走廊相连的一块国土。':'1477以后第戎本部归法国控制，低地继承、城市特权及摄政另有程序；哈布斯堡婚姻没有取消各省制度。',realmIds:['burgundy-duchy','flanders','brabant-late','holland-late','hainaut-late']},
   {title:'伊比利亚：婚姻、王冠、征服三种关系',text:y<1477?'1469婚姻发生时恩里克四世与胡安二世仍各自在位，不能提前画一个统一西班牙。':'阿拉贡与卡斯蒂利亚各有组成地域；格拉纳达1492交城，纳瓦拉1512占领、1513宣誓、1515王冠调整分别看。',realmIds:['castile-crown','aragon-crown','portugal-late','navarre-late','granada-late']},
   {title:'意大利：共和国、公爵与两个王国',text:'米兰公爵、佛罗伦萨家族主导、威尼斯总督、热那亚外来领主并非一种制度；那不勒斯与西西里同君主时仍分属不同王国。罗马在其他地域块外作教宗比较。',realmIds:['milan-late','florence-late','venice-late','genoa-late','south-italy','sicily','italy']},
  ]};
});
