import cores from './early-modern-expansion-cores.json';
import states from './early-modern-expansion-states.json';
import {expansionCommunity,expansionComparisonIds,expansionReading} from './early-modern-expansion';
import type {ExpansionSource} from './early-modern-expansion';
import type {HistoricalDetail,HistoricalFact,HistorySource} from './history-details';
const fact=(text:string,...sources:HistorySource[]):HistoricalFact=>({text,sources:[...new Set(sources)]});
const years=states.map(s=>s.year);
// Every entry is an explicit selected-year phase; no arbitrary-year extrapolation.
const novgorod=[
 '地方共和机构与王公权利并存；1456年加强莫斯科约束的条约尚未发生。',
 '地方机构仍在；1456年以后莫斯科约束增强，不等于地方议事制度已废。',
 '地方机构仍在，1471战败及条约尚在后来；不能提前写成1478归并后的总督城市。',
 '秋季受莫斯科军队围攻；1478年1月投降及废除地方制度尚未发生，年底不能直接涂为事后状态。',
 '1478以后由莫斯科总督统治、维彻已废；晚1480年代精英迁出不能全部提前到本年。',
 '莫斯科统治；晚1480年代已有精英迁移与土地重分配，不能当作1455地方制度原样延续。',
 '莫斯科统治，本年关闭汉萨德国商馆；不能把一次关闭无限延长到后来的1515。',
 '瓦西里三世辖下的城市；1478制度变化已发生，但本年商馆、驻军和居民状况未逐项核齐。',
 '瓦西里三世辖下；不能由1515同君主反推本年所有地方状况都相同，细部仍待核。',
];
const tver=[
 '独立的特维尔大公国，尚未1485莫斯科征服；本城是块外比较，不因与莫斯科链接即属其直辖。',
 '仍为特维尔大公国，本年发生君主交替；本批不强填未经细核的具体交接日。',
 '特维尔大公国仍在，受到莫斯科压力；1485征服尚未发生。',
 '仍保有特维尔大公国的独立政治层次，不以莫斯科大公的扩张主张代替本城实控。',
 '9月莫斯科围城后米哈伊尔逃往立陶宛，地方交伊凡年轻者，保留分封形式；并非所有地方制度当年消失。',
 '莫斯科控制下的王族领产，地方治理层次仍在；不是独立大公国原样延续，也不虚填代理交接细日。',
 '莫斯科控制下仍保王族领产/地方治理层次；1497以后最终整合不能提前全部倒填。',
 '已纳入莫斯科国家，瓦西里三世在位；先前分封形式和本年治理不能混作同一层次。',
 '已纳入莫斯科国家；本城不因固定核心没有扩展就被理解为仍独立。',
];
const pskov=[
 '地方维彻、市长等机构存在，与莫斯科有保护、司法等联系；不能提前写成1510后的行政状态。',
 '地方议事与王公/莫斯科联系并存，仍保有本地机构；不是莫斯科核心色块里的同一直属城市。',
 '地方机构仍在，未来1510的废除不倒填到本年；本批不强填未逐年核实的王公个人名单。',
 '地方机构仍在，军队参加莫斯科对诺夫哥罗德行动；出兵协作不等于已经被吞并。',
 '地方机构仍在，莫斯科总督权力增强；诺夫哥罗德1478的制度变化不能自动套来。',
 '仍有地方维彻、市长等政治身份；与伊凡三世关系密切不等于1510废除已发生。',
 '地方机构仍在；诺夫哥罗德本年关闭商馆不是普斯科夫所有地方权利同时终止。',
 '1510维彻、市长制度被废后改为大公总督治理，瓦西里三世在位。',
 '处于1510制度变化后的莫斯科统治；本条仅记录治理层次，不声称已完成逐街驻军复原。',
];
export const earlyModernExpansionDetails:HistoricalDetail[]=states.flatMap((s,i)=>{
 const y=s.year,cells=s.realms as Record<string,{ruler:string;status:string}>;
 return cores.flatMap(c=>c.cities.map(city=>{
  const cell=cells[c.id],community=expansionCommunity(c.id,y),keys=c.sources as ExpansionSource[];
  let polity=fact(cell.ruler+'。'+cell.status,...keys),people=fact(community.people,...community.peopleSources),language=fact(community.language,...community.languageSources);
  let nameNote=fact(`${city.displayName}与${city.name}为检索对照；现代国家只帮助找位置，不回填当年疆界。`);
  if(city.id==='copenhagen'){
   if(y===1477)people=fact('大学1475年获教宗许可，但尚未1478年王室文书及1479年开幕；许可、开课和全城市民制度不相同。','emNorthCopenhagen');
   if(y>=1485)people=fact('1475许可、1478年10月4日王室文书、1479年6月1日开幕及11月28日章程确认，显示大学团体和教会/王权的不同身份；不代表所有市民均为大学成员。','emNorthCopenhagen');
   if(y>=1515)language=fact('1495《丹麦韵文编年史》是丹麦语印本，印刷者Gotfred来自荷兰；这是既往印刷与人员流动，不是全城居民祖源或母语统计，也未提前放入1494。','emNorthPrint1495');
  }
  if(city.id==='bergen'){
   if(y===1455)polity=fact(polity.text+'本年汉萨势力追杀王室地方官奥拉夫·尼尔松并烧Munkeliv修院；城市内暴力和贸易权冲突不等于汉萨吞并整个卑尔根。',...polity.sources,'emNorthBergen');
   people=fact('1455修院遭焚与王室人员遇害，显示汉萨商人、地方王室人员、教士和居民权利冲突。'+(y>=1485?'1478修会已经返回；旧暴力事件不应写成本年仍在焚毁修院。':'1478修会返回尚未发生；修院与布吕根商人港区不是同一对象。'),'emNorthBergen');
  }
  if(city.id==='oslo'){
   if(y>=1515)polity=fact(polity.text+'克里斯蒂安二世1514已在奥斯陆完成挪威加冕，不能仍仅称为1506—1513阶段的副王。',...polity.sources,'emNorthCoronation');
   nameNote=fact('奥斯陆老城、阿克什胡斯与现代市政厅分开；本点不是精确加冕地点，也不提前采用1624年才出现的Christiania名称。','emNorthOslo','emNorthCoronation');
  }
  if(city.id==='uppsala'){
   people=y<1477?fact('主教座与地方居民先于大学存在；1477大学尚未创办，不把后来的师生活动倒填到本年。','emNorthUppsala1477'):y<1515?fact('1477年2月27日教宗许可、7月2日在Strängnäs签章程、10月7日乌普萨拉开课，是三道程序；学生、教士和市民不是同一政治身份，章程签署地也不是本城。','emNorthUppsala1477'):fact('乌普萨拉大学1515年后活动衰落并最终停止，不能持续复制1477开课时的状态；本批不强定一个来源未给出的停办日。','emNorthUppsalaDecline');
   language=fact('大学、教会书写与本地居民口语分别研究；本批没有乌普萨拉全城各年母语比例。');
  }
  if(city.id==='stockholm'){
   if(y>=1485)language=fact('1483斯内尔在斯德哥尔摩所印《生灵的道德对话》原文为拉丁语；1983影印/译本的瑞典语不冒充1483原文，更不代表全城唯一口语。','emNorthPrint1483');
   if(y===1517){polity=fact(polity.text+'11月14日城市议事簿记录对拆除大主教Stäket堡的支持，全国最后决定在11月23日；不混成同一天，也不说14日已拆完。',...polity.sources,'emNorthStockholm1517');people=fact('议事簿中的市民/市议会支持反映政治代表及城市立场，不能扩大成全瑞典居民普选或每名居民共同决定。','emNorthStockholm1517');language=fact('1517年11月14日城市议事簿有古瑞典语转写；这是特定城市政务书写，不覆盖所有居民口语。1483印本仍应按其拉丁原文理解。','emNorthStockholm1517','emNorthPrint1483');}
  }
  if(city.id==='buda'&&y===1455)polity=fact(polity.text+'1453年2月1日原件DL24762已标拉斯洛五世为国王、匈雅提为前总督，原件及Narratio为拉丁文；本条不将军事统帅升格为本年君主或摄政。',...polity.sources,'emCentralHunyadi');
  if(city.id==='buda'&&y===1455)language=fact('1453年2月1日DL24762原件语言字段为拉丁文；这是一份王室法律文书，不等于布达所有居民的日常口语。','emCentralHunyadi');
  if(city.id==='vilnius'&&y===1494)polity=fact(polity.text+'本年与莫斯科的谈判及1495海伦娜婚礼分开，不把次年婚礼提前。',...polity.sources,'emCentralLithuania','emEastIvanIII');
  if(city.id==='vilnius'&&y===1517)polity=fact(polity.text+'本年关于西吉斯蒙德与博娜的婚姻谈判，不能直接写成婚礼已在本年举行。',...polity.sources,'emCentralLithuania');
  if(city.id==='novgorod'){
   polity=fact(novgorod[i],'emEastIvanIII','emEastMoscowChronology');people=fact('地方议事、市长、王公、大主教、商人及乡村居民有不同权利；1478制度变化与晚1480年代迁移分别看，不把政治隶属变化当作居民人种整体更换。','emEastIvanIII');
   language=y>=1515?fact('1497法典第67条涉及莫斯科与诺夫哥罗德地区的公布，现据古罗斯语刊本转录；这是法律传播而非本年口语调查。','emEastSudebnik'):fact('本年地方事务与贸易书写需要逐份文书核验；莫斯科宫廷或商馆名称不作为全城语言统计。');
  }
  if(city.id==='tver'){
   polity=fact(tver[i],'emEastTver','emEastMoscowChronology');people=fact('地方王公、贵族、城市居民和后来王室领产治理身份分开；1485军事控制、分封形式与1497以后整合不是同一时点。','emEastTver');language=fact('本批未核齐特维尔本年居民口语与书写样本，不能把莫斯科1497刊本直接当作本地语言普查。');
  }
  if(city.id==='pskov'){
   polity=fact(pskov[i],'emEastPskov','emEastIvanIII','emEastMoscowChronology');people=fact('维彻、市长、王公/总督和居民并非相同身份；1510制度被废是治理变化，不代表所有居民都迁走或更换祖源。','emEastPskov');language=fact('本年全城口语、教会书写与商贸文本仍待独立整理，不由1510政治变化生成语言疆界。');
  }
  if(['hadrianople','bursa'].includes(city.id)){people=fact('本城苏丹与治理阶段已核验；同期地方居民身份、社群和逐年文书仍待补。加拉塔特许属于君士坦丁堡方向的比较，不能移成本城居民调查。');language=fact('本城各年原始文书及口语分布尚未核齐；不能把加拉塔传本的语言直接推广到本城。');}
  const near=['denmark-late','norway-late','sweden-late'].includes(c.id)?['copenhagen','oslo','bergen','stockholm','uppsala']:['poland','lithuania','bohemia','hungary'].includes(c.id)?['krakow','vilnius','prague','buda']:c.id==='moscow-rus'?['moscow','novgorod','tver','pskov','vilnius']:['byzantium','hadrianople','bursa','buda'];
  return {id:`${city.id}-early-modern-expansion-${y}`,placeId:city.id,title:city.name,displayName:city.displayName,from:y,to:y,focusYear:y,period:`${y}年年末；年内程序和既往文书分别标注`,kind:'历史城市',polity,
   territory:fact(city.location+(expansionComparisonIds.includes(city.id)?'本城在莫斯科固定着色核心之外，实际归属按本条所选年份看；不因链接就判为已属莫斯科。':'')+'城市代表点不是完整辖地、城墙或逐年实控疆界。'),
   people,language,nameNote,related:near.filter(id=>id!==city.id),reading:expansionReading,
   readingNote:'课程原图是复合时段比较，另读页为后世丹麦参战背景；本城当前君主、制度和文书日期依据独立可读来源。法律规范、文书传本、原始语言与居民口语分别记录。'} as HistoricalDetail;
 }));
});
export const expansionDetailYears=years;
