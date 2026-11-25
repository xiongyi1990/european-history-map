import cores from './early-modern-cores.json';
import {earlyModernFrames,earlyModernCommunity,earlyModernReading,earlyModernState} from './early-modern';
import {earlyModernSources as sources} from './early-modern-sources';
import type {EarlyModernSource} from './early-modern';
import type {GazetteerPlace} from './model';
import type {HistoricalDetail,HistoricalFact,HistorySource} from './history-details';
const fact=(text:string,...sources:HistorySource[]):HistoricalFact=>({text,sources:[...new Set(sources)]});
const newPlace=(id:string,name:string,modern:string,aliases:string[],coords:[number,number],key:EarlyModernSource,description:string):GazetteerPlace=>({id,name,modern,aliases,coords,source:sources[key].url,kind:'近代早期历史地点',description});
export const earlyModernPlaces:GazetteerPlace[]=[
 newPlace('valladolid','巴利亚多利德（瓦拉多利德）','西班牙 · 巴利亚多利德',['Valladolid','瓦拉多利德','伊莎贝拉婚姻'],[-4.725,41.652],'emIsabella','约略城市代表点，关联1469婚姻；不是比韦罗宫房间或婚礼精确坐标。'),
 newPlace('st-albans','圣奥尔本斯城区战事','英国 · 圣奥尔本斯',['St Albans','Saint Albans','圣奥尔班斯','1455'],[-.34,51.75],'emStAlbans','城市街战区域代表点，战斗关联Holywell Hill、Chequer Street及St Peter’s Street；不是博物馆地址或全军阵线。'),
 newPlace('towton','陶顿—萨克斯顿战役地域','英国 · 北约克郡',['Towton','Saxton','陶顿战役'],[-1.274446,53.824626],'emTowton','Historic England登记代表格网SE4785836728转WGS84；代表登记战场地域，不是国王、部队或战线精确位置。'),
 newPlace('nancy','南锡战役地域','法国 · 南锡',['Nancy','南锡之战','大胆查理'],[6.18,48.69],'emNancy','约略城市与战事地域点；十字架纪念物、原圣让池塘及完整战场不是同一对象。'),
 newPlace('bosworth','博斯沃思战役地域','英国 · 莱斯特郡',['Bosworth','Fenn Lane','博斯沃斯','博斯沃思原野'],[-1.418801,52.584456],'emBosworth','登记代表格网SP3947698675转WGS84。登记区含多处教区与地形；实际作战考古区联系Fenn Lane，不能用Ambion Hill游客中心代替。'),
 newPlace('melegnano','梅莱尼亚诺（马里尼亚诺）','意大利 · 梅莱尼亚诺',['Melegnano','Marignano','马里尼亚诺','马里尼亚诺战役'],[9.32,45.36],'emMarignano','米兰东南约16公里的城市/战役地域代表点；不是1515年方阵、行军路线或精确阵地边线。'),
];
const ownKeys=(keys:string[])=>keys as EarlyModernSource[];
export const earlyModernDetails:HistoricalDetail[]=earlyModernFrames.flatMap(frame=>{
 const y=frame.year,s=earlyModernState(y)!;
 return cores.flatMap(core=>core.cities.map(city=>{
  const r=frame.realms.find(r=>r.id===core.id)!,community=earlyModernCommunity(core.id,y),keys=ownKeys(core.sources);
  let polity=fact(r.ruler+'。'+r.status,...keys),people=fact(community.people,...community.peopleSources),language=fact(community.language,...community.languageSources);
  if(city.id==='rome')polity=fact(`本年末罗马教宗为${s.pope}。教宗职位、罗马城市治理与完整教皇领土分开；这个块外城市不能证明北中部灰色参照全为教皇直辖。`,'emPopes');
  if(city.id==='valladolid'&&y===1469)polity=fact('1469年10月19日伊莎贝拉与斐迪南在此结婚；年底卡斯蒂利亚仍由恩里克四世在位，阿拉贡仍由胡安二世在位。婚姻不是两个王冠已经合并。','emIsabella','emIberia');
  if(city.id==='granada'&&y===1485)polity=fact('1485年8月21日归还地产文书署扎加尔，支持格拉纳达城市治理的具体证据。博阿卜迪勒另有竞争势力，不据此画整个王国都由扎加尔独占。','emGranadaDeeds','emNasrid');
  if(city.id==='wittenberg'&&y>=1515){polity=fact(polity.text+'维滕贝格处在萨克森选侯腓特烈智者的地方权力背景下；1502大学特许分别出现选侯请求和马克西米连授予两个层次，不等于皇帝直接治理全城。','emWittenbergCharter','emWittenbergElector',...polity.sources);}
  if(city.id==='wittenberg'&&y===1517){polity=fact('1517年10月31日路德致阿尔布雷希特的信件可确认；传统所说把九十五条论纲钉在教堂门上，史料解释仍有争论。地方统治背景是萨克森选侯腓特烈智者，帝国皇帝则是马克西米连；不因论纲立刻成立一个新教国家。','emLuther','emWittenbergElector','emWittenbergCharter');people=fact('教士、大学师生、地方统治者与城市居民有不同位置；路德的主张不能当作所有居民当日已改宗的记录。1502大学特许是选侯请求、帝国君主授予的文书个案。','emLuther','emWittenbergCharter');language=fact('本条依据书信及后世论纲传播讨论；没有据一次宗教争论推算全城口语或全欧洲识字率。','emLuther');}
  if(city.id==='london'&&y>=1477){people=fact('卡克斯顿在布鲁日英格兰商人社群活动后，于1476威斯敏斯特租账中出现，1477完成英文印本；商人、译者、印刷者及读者身份不能合成一种居民人种。','emCaxton');language=fact('1477《哲人言行录》由法文译为英文并印行，是具体文字传播证据，不是伦敦全体居民唯一口语的调查。','emCaxton');}
  if(city.id==='bruges'&&y>=1469){people=fact('1462卡克斯顿任布鲁日英格兰商人社群总管；这是跨境商人团体，不表示全城市民都来自英格兰。'+community.people,'emCaxton',...community.peopleSources);language=fact('英文、法文的翻译印刷联系可由卡克斯顿个案追踪；商人社群语言不能替代整座布鲁日的口语构成。','emCaxton');}
  const related=core.cities.filter(p=>p.id!==city.id).map(p=>p.id);
  const nearest=core.id==='england'?['paris','edinburgh']:core.id==='scotland'?['london']:['castile-crown','aragon-crown','portugal-late','navarre-late','granada-late'].includes(core.id)?['toledo','barcelona','lisbon','pamplona','granada']:['flanders','brabant-late','holland-late','hainaut-late','burgundy-duchy'].includes(core.id)?['dijon','ghent','brussels','the-hague','mons']:['milan-late','florence-late','venice-late','genoa-late','south-italy','sicily','italy'].includes(core.id)?['milan','florence','venice','genoa','naples','palermo','rome']:['paris','frankfurt','wittenberg'];
  return {id:`${city.id}-early-modern-${y}`,placeId:city.id,title:city.name,displayName:city.displayName,from:y,to:y,focusYear:y,period:frame.eventDate,kind:city.id==='rome'?'教廷驻地':'历史城市',
   polity,territory:fact(city.location+(city.id==='wittenberg'?'本城在本阶段着色阅读核心之外，是帝国内萨克森地方权力的块外比较；留白不表示不属于帝国。':'')+'城市/遗址代表点与王冠领土、城市辖地或围城阵线不同；本条不提供精确辖区多边形。'),people,language,
   nameNote:fact(`${city.displayName}与${city.name}作古今检索对照；今天国家只辅助定位，不倒填为当年国界。`),
   related:[...new Set([...related,...nearest])].filter(id=>id!==city.id),reading:earlyModernReading,
   readingNote:'课程209、212讲的实读页只作阅读线索；本年王号、制度和城市事件另据直接可读文书、官方目录与学术材料，尚非全欧洲实控核验。'} as HistoricalDetail;
 }));
});
const event=(id:string,year:number,title:string,polity:string,territory:string,keys:EarlyModernSource[],related:string[],people?:string,peopleKeys:EarlyModernSource[]=[]):HistoricalDetail=>({
 id:`${id}-early-modern-${year}`,placeId:id,title,from:year,to:year,focusYear:year,period:`${year}年事件地点；年度总图取年末`,kind:'事件地点',polity:fact(polity,...keys),territory:fact(territory,...keys),
 people:fact(people??'交战军队、政治支持者和当地居民分别理解；战役双方不是两种人种，也不据军队身份推算居民祖源。',...peopleKeys),language:fact('本条定位战事与地形关系，不提供居民语言或人口比例。'),nameNote:fact('事件地名与今天位置帮助定位；约略点不等于完整战场、行军轨迹或王朝疆界。'),related,reading:earlyModernReading,
});
earlyModernDetails.push(
 event('st-albans',1455,'第一次圣奥尔本斯战役：1455年5月22日','约克派与王室军队在城区交战，亨利六世仍为英王；理查后来担任护国公，却从未成为英格兰国王。','圣奥尔本斯在伦敦西北，战事涉及今Holywell Hill、Chequer Street、St Peter’s Street一带；仅用城市地域代表点。',['emStAlbans','emHenryVI'],['london','towton']),
 event('towton',1461,'陶顿战役：1461年3月29日','约克派胜利增强爱德华四世王位，但亨利六世与王后仍继续活动；不能把胜负当作全部居民共同选择。','陶顿与萨克斯顿在约克西南方向；登记代表格网转为WGS84，未复原全军阵线。',['emTowton','emEdwardIV'],['london','st-albans','bosworth']),
 event('nancy',1477,'南锡战役：1477年1月5日','洛林、瑞士和阿尔萨斯部队击败勃艮第军，大胆查理战死；第戎与低地的继承、控制和特权随后分流。','南锡在法国东北内陆；原圣让池塘、遗体发现地、今日十字架与完整作战地域分开。',['emNancy','emNancyCharter'],['dijon','ghent','brussels'],'勒内二世1477年2月给南锡居民减税；馆藏展示的是1497年确认文书，不能把这份后来的羊皮纸当成1477当年实物。',['emNancyCharter']),
 event('bosworth',1485,'博斯沃思战役：1485年8月22日','理查三世战死，亨利都铎随后即位为亨利七世。官方登记摘要有21日笔误，本条日期采用莱斯特大学确认的22日。','博斯沃思登记地域位于英格兰中部莱斯特郡；Fenn Lane考古修订区域在Ambion Hill西南，游客中心和纪念位置不能代替实际作战区。',['emBosworth','emBosworthDate','emBosworthLocation'],['london','towton']),
 event('melegnano',1515,'马里尼亚诺战役：1515年9月13—14日','法国弗朗索瓦一世与威尼斯援军击败保卫米兰的瑞士部队，随后10月斯福尔扎投降、法王入米兰。1516和约是后续事件，不将1515解释为瑞士中立即时成立。','马里尼亚诺今名梅莱尼亚诺，在米兰东南约16公里。法国越阿尔卑斯进入意大利、威尼斯由东侧参战是方向关系，未提供经过核验的逐段行军轨迹。',['emMarignano','emMilan1515'],['milan','venice','genoa']),
);
