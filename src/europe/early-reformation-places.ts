import {reformationStates,reformationCores,reformationReading} from './early-reformation';
import {keyYearComparisonIds} from './early-modern-key-years';
import type {HistoricalDetail,HistoricalFact,HistorySource} from './history-details';
import type {GazetteerPlace} from './model';
const fact=(text:string,sources:string[]=[]):HistoricalFact=>({text,sources:[...new Set(sources)] as HistorySource[]});
export const reformationPlaces:GazetteerPlace[]=[{
 id:'aleppo',name:'阿勒颇（哈拉卜）',modern:'叙利亚 · 阿勒颇',aliases:['Aleppo','Halab','Alep','哈拉卜','阿勒颇'],coords:[37.1627777778,36.1991666667],kind:'历史城市参考',source:'https://whc.unesco.org/en/list/21/',description:'UNESCO古城登记N36°11′57″ E37°09′46″代表坐标。用于城市定位，非1516达比克战场；战事约在本城以北38公里，不虚构精确阵地。',
}];
const outside=['aleppo','damascus','cairo'];
export const reformationDetails:HistoricalDetail[]=reformationStates.flatMap(s=>reformationCores.flatMap(c=>c.cities.map(city=>{
 const cell=s.realms[c.id],specific=cell.cities?.[city.id],community=cell.communities?.[city.id];
 return {id:`${city.id}-reformation-${s.year}`,placeId:city.id,title:city.name,displayName:city.displayName,from:s.year,to:s.year,focusYear:s.year,period:s.moment,kind:city.id==='rome'?'教廷驻地':'历史城市',
  polity:fact(specific?.text??cell.ruler+'。'+cell.status,specific?.sources??cell.sources),
  territory:fact(city.location+(keyYearComparisonIds.includes(city.id)?'固定着色核心之外的比较点，链接不决定归属。':'')+'固定阅读包络不代表年度实控疆界，城市点不代替全境。'),
  people:fact(community?.people?.text??cell.people?.text??'君主、官员、城市机构、教会、商人、军人和其他居民身份不同。本城本年完整社群、人口和祖源材料未核齐。',community?.people?.sources??cell.people?.sources),
  language:fact(community?.language?.text??cell.language?.text??'本城本年完整居民口语分布尚待核验。文书语言、宗教身份和君主家族不自动代表居民母语。',community?.language?.sources??cell.language?.sources),
  nameNote:fact('异名支持古今检索；现代所在国家只帮助定位，不回填历史归属或居民身份。'),
  related:[...new Set([...c.cities.map(p=>p.id),...s.focus.map(([id])=>id),...(c.id==='straits'?outside:[])])].filter(id=>id!==city.id),
  reading:reformationReading,readingNote:'1512/1516/1519按各自事件与独立政治矩阵核对。持续控制阶段可以支持其中的时点，但不宣称每年均有新驻军册；既往材料和未来程序分别标日期。',
 } as HistoricalDetail;
})));
for(const s of reformationStates)for(const id of outside){
 const syrian=id!=='cairo',ottoman=s.year===1519||s.year===1516&&syrian;
 const ruler=ottoman?'奥斯曼塞利姆一世':s.year===1516?'马穆鲁克图曼贝伊二世':'马穆鲁克坎苏·高里';
 const name=id==='aleppo'?'阿勒颇（哈拉卜）':id==='damascus'?'大马士革':'开罗';
 const transition=s.year===1512?'1516达比克与1517埃及征服均尚未发生。':s.year===1516?(syrian?'1516达比克战后已进入奥斯曼叙利亚阶段，开罗却仍马穆鲁克。':'图曼贝伊1516年10月继位。年末开罗仍为马穆鲁克都城；1517年1月里达尼亚战役及随后入城尚未发生。'):'1517征服后已在奥斯曼统治阶段，不能以君主或驻军身份替代所有城市居民。';
 reformationDetails.push({id:`${id}-reformation-${s.year}`,placeId:id,title:name,displayName:id==='aleppo'?'Halab / Aleppo':id==='damascus'?'Dimashq / Damascus':'al-Qahira / Cairo',from:s.year,to:s.year,focusYear:s.year,period:s.moment,kind:'历史城市',
  polity:fact(`${name}：${ruler}。${transition}`,['emEastSelim','reformGhawri','reformTumanbay','reformDabiq']),
  territory:fact((id==='aleppo'?'今叙利亚北部阿勒颇；1516年8月24日达比克战事约在城北38公里，城市坐标不是精确战场。':id==='damascus'?'今叙利亚南部大马士革，阿勒颇以南，沿陆路通向巴勒斯坦和埃及。':'今埃及开罗、尼罗河谷，位于阿勒颇和大马士革以南；本城与福斯塔特点分开。')+'三城都在固定着色核心之外，不能从海峡色块推断叙利亚/埃及完整疆界。',id==='aleppo'?['reformDabiq']:[]),
  people:fact('王朝、军人和城市居民不是同一种身份。本年完整社群、法律身份及人口比例仍待核，不将马穆鲁克或奥斯曼政权称作全体居民人种。'),language:fact('本年本城各社群口语及文书语言未完整核对；君主姓名、宗教和地图色块不能作为母语分布。'),nameNote:fact('阿勒颇/哈拉卜、大马士革/Dimashq、开罗/al-Qahira分别为古今异名线索；现代国名不代表本年国界。'),
  related:[...outside.filter(p=>p!==id),'byzantium','bursa'],reading:reformationReading,readingNote:'课程作为阅读背景，三城归属与扩张时间另据TDV实际正文；臣服要求不是已经控制，1516与1517分开。',
 });
}
reformationDetails.push({id:'ravenna-reformation-1512',placeId:'ravenna',title:'拉文纳：1512年4月11日战役',displayName:'Ravenna / Ronco / Montone',from:1512,to:1512,focusYear:1512,period:'1512年4月11日战事；不冒充年末城市控制',kind:'事件地点',
 polity:fact('法军与埃斯特盟军对神圣同盟军作战，法军战术获胜、加斯东·德·富瓦战死。随后意大利战争中的撤军与米兰年末复归须分开，胜仗不等于持续占领。',['reformRavenna','emGenoaOttaviano','emMilan1515']),
 territory:fact('战事在拉文纳以南罗恩科河与蒙托内河之间的平原。采用既有拉文纳城市代表点；1557年纪念柱、后来移位与实际战场不是同一点，未虚构行军路线或阵线。',['reformRavenna']),
 people:fact('参战军队、统治家族与当地居民分别看；军事阵营不等于居民种族。'),language:fact('战役记录不提供本城全体居民语言比例。'),nameNote:fact('罗恩科/蒙托内是战事地理线索；1557年纪念物不是1512建造。',['reformRavenna']),related:['milan','genoa','venice','rome'],reading:reformationReading,readingNote:'独立核对官方旅游正文与DBI后续政治；不采DBI另一处把战役误写成法国当日撤退的句子。',
});
